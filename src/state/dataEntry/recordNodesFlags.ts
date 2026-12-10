import { ArenaRecordNodesMap, RecordNodes } from "@openforis/arena-core";

export const removeNodesFlags = (nodes: ArenaRecordNodesMap) => {
  for (const node of Object.values(nodes)) {
    // unchanged nodes of the stored record (frozen by the store) can be in the update result as they are
    if (Object.isFrozen(node)) continue;
    RecordNodes.removeStatusFlags({ node, sideEffect: true });
  }
};
