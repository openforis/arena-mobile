import { ArenaUuid } from "@openforis/arena-core";

// stored file names come from imported records: this one can't point to another folder (e.g. "../..")
export const isValidFileUuid = (fileUuid: ArenaUuid): boolean =>
  /^[\w-]+$/.test(fileUuid);
