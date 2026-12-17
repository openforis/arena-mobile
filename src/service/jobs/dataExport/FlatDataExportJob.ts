import {
  ArenaRecordNode,
  FlatDataExportDefaultOptions,
  ArenaFlatDataExportOptions,
  Dates,
  ArenaDictionary,
  FlatDataExportModel,
  FlatDataFiles,
  ArenaAnyNodeDef,
  ArenaRecordNodeValueFile,
  NodeDefs,
  NodeDefType,
  Promises,
  Records,
  ArenaSurvey,
  Surveys,
  UniqueFileNamesGenerator,
  ArenaUuid,
} from "@openforis/arena-core";

import {
  ArenaMobileRecord,
  JobMobile,
  JobMobileContext,
  RecordSummary,
} from "model";

import { RecordFileService, RecordService } from "service";

import { Files, FlatDataWriter } from "utils";

import { extractRowNodeData, RowData } from "./recordFlatDataExtractor";

type FlatDataExportJobContext = JobMobileContext & {
  survey: ArenaSurvey;
  cycle: string;
  options: ArenaFlatDataExportOptions;
  outputFileUri?: string;
};

export type FlatDataExportJobResult = {
  outputFileUri: string;
};

export class FlatDataExportJob extends JobMobile<
  FlatDataExportJobContext,
  FlatDataExportJobResult
> {
  private tempFolderUri?: string;
  private nodeDefsToExport?: ArenaAnyNodeDef[];
  private dataExportModelByNodeDefUuid: ArenaDictionary<FlatDataExportModel> =
    {};
  private readonly uniqueFileNameGenerator: UniqueFileNamesGenerator =
    new UniqueFileNamesGenerator();
  // ancestor file attributes are repeated in every descendant row: copy each file once
  private readonly exportedFileUuids = new Set<ArenaUuid>();

  constructor(context: FlatDataExportJobContext) {
    super({
      ...context,
      options: { ...FlatDataExportDefaultOptions, ...context.options },
    });
  }

  determineNodeDefsToExport(): ArenaAnyNodeDef[] {
    const { survey, cycle, options } = this.context;
    const { exportSingleEntitiesIntoSeparateFiles } = options;
    const result: ArenaAnyNodeDef[] = [];
    Surveys.visitDescendantsAndSelfNodeDef({
      survey,
      cycle,
      nodeDef: Surveys.getNodeDefRoot({ survey }),
      visitor: (nodeDef) => {
        if (
          NodeDefs.isRoot(nodeDef) ||
          NodeDefs.isMultiple(nodeDef) ||
          (NodeDefs.isSingleEntity(nodeDef) &&
            exportSingleEntitiesIntoSeparateFiles)
        ) {
          result.push(nodeDef);
        }
      },
    });
    return result;
  }

  protected override async execute(): Promise<void> {
    const { survey } = this.context;

    this.logger.debug("Creating temporary folder for data export files");
    this.tempFolderUri = await this.createTempFolder();

    this.nodeDefsToExport = this.determineNodeDefsToExport();
    const nodeDefsToExportNames = this.nodeDefsToExport.map((nodeDef) =>
      NodeDefs.getName(nodeDef),
    );
    this.logger.debug(`Determined nodeDefs to export:`, {
      nodeDefsToExport: nodeDefsToExportNames,
    });
    this.logger.debug("Creating data export files");
    await this.createDataExportFiles();

    this.logger.debug("Fetching records to export...");
    const { cycle } = this.context;
    const recordSummaries = await RecordService.fetchRecords({ survey, cycle });
    this.logger.debug(`Found ${recordSummaries.length} records to export`);

    this.total = recordSummaries.length;

    this.logger.debug("Exporting records...");
    await Promises.each(
      recordSummaries,
      async (recordSummary) => {
        await this.exportRecord({ recordSummary });
        this.incrementProcessedItems();
      },
      () => this.isCancelRequestedOrNotRunning(),
    );

    if (this.isCancelRequestedOrNotRunning()) {
      this.logger.debug("Flat data export canceled");
      return;
    }
    await this.generateOutputFile();
  }

  private async createDataExportFiles() {
    const { survey, cycle, options } = this.context;
    const { includeFiles } = options;
    await Promises.each(this.nodeDefsToExport!, async (nodeDef, index) => {
      const dataExportModel = new FlatDataExportModel({
        survey,
        cycle,
        nodeDefContext: nodeDef,
        options,
      });
      const headers = dataExportModel.headers;

      this.dataExportModelByNodeDefUuid[nodeDef.uuid] = dataExportModel;

      const fileName = FlatDataFiles.getFileName({
        nodeDef,
        index,
        extension: "csv",
      });
      const tempFileUri = Files.path(this.tempFolderUri, fileName);
      await FlatDataWriter.writeCsvHeaders({ fileUri: tempFileUri, headers });
    });

    if (includeFiles) {
      // create attached files subfolder
      const attachedFilesFolderUri = Files.path(
        this.tempFolderUri,
        FlatDataFiles.attachedFilesSubfolderName,
      );
      await Files.mkDir(attachedFilesFolderUri);
    }
  }

  private async exportRecord({
    recordSummary,
  }: {
    recordSummary: RecordSummary;
  }) {
    const { survey, options } = this.context;
    const { nullsToEmpty, includeFiles } = options;

    this.logger.debug(`Exporting data for record: ${recordSummary.id}`);

    const record = await RecordService.fetchRecord({
      survey,
      recordId: recordSummary.id,
    });

    await Promises.each(
      this.nodeDefsToExport!,
      async (nodeDef, nodeDefToExportIndex) => {
        const { rowsData, fileValues } = this.exportRecordNodes({
          nodeDef,
          record,
        });

        const fileName = FlatDataFiles.getFileName({
          nodeDef,
          index: nodeDefToExportIndex,
          extension: "csv",
        });
        const tempFileUri = Files.path(this.tempFolderUri, fileName);

        await FlatDataWriter.appendCsvRows({
          fileUri: tempFileUri,
          rows: rowsData,
          options: { nullsToEmpty },
        });

        if (includeFiles && fileValues.length > 0) {
          await this.exportRecordFiles({ record, fileValues });
        }
      },
      () => this.isCancelRequestedOrNotRunning(),
    );
  }

  private async exportRecordFiles({
    record,
    fileValues,
  }: {
    record: ArenaMobileRecord;
    fileValues: ArenaRecordNodeValueFile[];
  }) {
    const { survey } = this.context;
    const surveyId = survey.id!;

    const fileUuidsToExport = [
      ...new Set<ArenaUuid>(fileValues.map(({ fileUuid }) => fileUuid)),
    ].filter((fileUuid) => !this.exportedFileUuids.has(fileUuid));
    if (fileUuidsToExport.length === 0) return;

    this.logger.debug(
      `Exporting ${fileUuidsToExport.length} attached files for record ${record.uuid}`,
    );

    await Promises.each(
      fileUuidsToExport,
      async (fileUuid) => {
        this.exportedFileUuids.add(fileUuid);
        const mappedFileName =
          this.uniqueFileNameGenerator.fileNamesByKey[fileUuid] ?? fileUuid;
        const exportedRecordFilePath = Files.path(
          this.tempFolderUri,
          FlatDataFiles.attachedFilesSubfolderName,
          mappedFileName,
        );
        const sourceFileUri = RecordFileService.getRecordFileUri({
          surveyId,
          fileUuid,
        });
        if (await Files.exists(sourceFileUri)) {
          await Files.copyFile({
            from: sourceFileUri,
            to: exportedRecordFilePath,
          });
        } else {
          this.logger.error(
            `File with uuid ${fileUuid} not found for record ${record.uuid} file export`,
          );
        }
      },
      () => this.isCancelRequestedOrNotRunning(),
    );
  }

  private async generateOutputFile() {
    this.logger.debug("Generating output file...");
    const { tempFolderUri } = this;
    if (!tempFolderUri) {
      throw new Error("FlatDataExportJob: temp folder not created");
    }
    const { survey } = this.context;
    const surveyName = Surveys.getName(survey);
    const timestamp = Dates.nowFormattedForExpression();
    const outputFileName = `arena-mobile-data-export-${surveyName}-${timestamp}.zip`;
    const outputFileUri = Files.path(Files.cacheDirectory, outputFileName);
    this.context.outputFileUri = outputFileUri;
    await Files.zip(tempFolderUri, outputFileUri);
    this.logger.debug(`Output file generated: ${outputFileUri}`);
  }

  private exportRecordNodes({
    nodeDef,
    record,
  }: {
    nodeDef: ArenaAnyNodeDef;
    record: ArenaMobileRecord;
  }): { rowsData: RowData[]; fileValues: ArenaRecordNodeValueFile[] } {
    const { survey, cycle, options } = this.context;
    const { addCycle } = options;

    const rowsData: RowData[] = [];
    const totalFileValues: ArenaRecordNodeValueFile[] = [];

    const nodes = Records.getNodesByDefUuid(nodeDef.uuid)(record);
    for (const node of nodes) {
      // every node will be a row in the CSV file
      const csvRowData: RowData = [];
      if (addCycle) {
        csvRowData.push(cycle);
      }
      // extract node (entity or attribute) data and ancestor attributes (or only key attributes) data
      Surveys.visitAncestorsAndSelfNodeDef({
        survey,
        nodeDef,
        visitor: (nodeDefAncestor) => {
          const { rowData: ancestorNodesRowValues, fileValues } =
            this.extractAncestorNodeRowData({
              record,
              nodeDef,
              node,
              nodeDefAncestor,
            });
          csvRowData.unshift(...ancestorNodesRowValues);
          totalFileValues.push(...fileValues);
        },
      });

      rowsData.push(csvRowData);
    }
    return { rowsData, fileValues: totalFileValues };
  }

  private extractAncestorNodeRowData({
    record,
    nodeDef,
    node,
    nodeDefAncestor,
  }: {
    record: ArenaMobileRecord;
    nodeDef: ArenaAnyNodeDef;
    node: ArenaRecordNode;
    nodeDefAncestor: ArenaAnyNodeDef;
  }): { rowData: RowData; fileValues: ArenaRecordNodeValueFile[] } {
    const { context, uniqueFileNameGenerator } = this;
    const { survey, cycle, options } = context;
    const { includeAncestorAttributes, includeFiles } = options;
    const dataExportModel = this.dataExportModelByNodeDefUuid[nodeDef.uuid]!;

    const rowData: RowData = [];
    const fileValues: ArenaRecordNodeValueFile[] = [];

    const ancestorNode = Records.getAncestor(
      node,
      nodeDefAncestor.uuid,
    )(record)!;
    const ancestorAttributeDefs =
      includeAncestorAttributes || nodeDefAncestor === nodeDef
        ? dataExportModel.extractAncestorAttributeDefs(nodeDefAncestor)
        : Surveys.getNodeDefKeys({ survey, cycle, nodeDef: nodeDefAncestor });
    for (const ancestorAttrDef of ancestorAttributeDefs) {
      const ancestorAttributeNode = Records.getDescendant(
        ancestorNode,
        ancestorAttrDef,
      )(record);
      const ancestorAttributeRowData = extractRowNodeData({
        survey,
        cycle,
        record,
        node: ancestorAttributeNode,
        nodeDef: ancestorAttrDef,
        options,
        uniqueFileNameGenerator,
      });
      rowData.push(...ancestorAttributeRowData);

      if (
        includeFiles &&
        ancestorAttributeNode &&
        NodeDefs.getType(ancestorAttrDef) === NodeDefType.file
      ) {
        const value = ancestorAttributeNode.value;
        if (value) {
          fileValues.push(value as ArenaRecordNodeValueFile);
        }
      }
    }
    return { rowData, fileValues };
  }

  protected override generateResult(): Promise<FlatDataExportJobResult> {
    const { outputFileUri } = this.context;
    // at this point, outputFileUri must be defined
    return Promise.resolve({ outputFileUri: outputFileUri! });
  }
}
