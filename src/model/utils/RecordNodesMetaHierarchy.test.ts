import { ArenaRecord, ArenaRecordNode } from "@openforis/arena-core";

import { RecordNodesMetaHierarchy } from "./RecordNodesMetaHierarchy";

const newNode = (uuid: string, parentUuid?: string): ArenaRecordNode =>
  ({
    uuid,
    parentUuid,
    nodeDefUuid: `def-${uuid}`,
    recordUuid: "record-1",
    meta: {},
  }) as ArenaRecordNode;

const newRecord = (nodes: ArenaRecordNode[]): ArenaRecord =>
  ({
    uuid: "record-1",
    nodes: Object.fromEntries(nodes.map((node) => [node.uuid, node])),
  }) as ArenaRecord;

const getMetaHierarchy = (record: ArenaRecord, uuid: string) =>
  (record.nodes?.[uuid]?.meta as { h?: string[] } | undefined)?.h;

describe("RecordNodesMetaHierarchy.withNodesMetaHierarchy", () => {
  const record = newRecord([
    newNode("root"),
    newNode("plot", "root"),
    newNode("tree", "plot"),
    newNode("tree-attr", "tree"),
  ]);

  test("adds the ancestor uuids (root first) found going up the parent uuids", () => {
    const recordWithHierarchy =
      RecordNodesMetaHierarchy.withNodesMetaHierarchy(record);
    expect(getMetaHierarchy(recordWithHierarchy, "root")).toEqual([]);
    expect(getMetaHierarchy(recordWithHierarchy, "plot")).toEqual(["root"]);
    expect(getMetaHierarchy(recordWithHierarchy, "tree-attr")).toEqual([
      "root",
      "plot",
      "tree",
    ]);
  });

  test("keeps the other meta items and doesn't modify the given record", () => {
    const recordWithMeta = newRecord([
      newNode("root"),
      {
        ...newNode("plot", "root"),
        meta: { childApplicability: { a: false } },
      },
    ]);
    const recordWithHierarchy =
      RecordNodesMetaHierarchy.withNodesMetaHierarchy(recordWithMeta);
    expect(recordWithHierarchy.nodes?.plot?.meta).toEqual({
      childApplicability: { a: false },
      h: ["root"],
    });
    expect(getMetaHierarchy(recordWithMeta, "plot")).toBeUndefined();
  });
});
