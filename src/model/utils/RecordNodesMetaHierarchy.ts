import {
  ArenaRecord,
  ArenaRecordNode,
  ArenaRecordNodesMap,
  Records,
} from "@openforis/arena-core";

// key of the node meta hierarchy (ancestor uuids), no longer in arena-core
const metaHierarchyKey = "h";

// Arena servers released before the hierarchy was found going up the parent uuids validate the uploaded nodes
// with it, and drop the nodes without it: it's added to the exported records until they are all updated.
const withNodesMetaHierarchy = (record: ArenaRecord): ArenaRecord => {
  const nodes: ArenaRecordNodesMap = {};
  for (const [uuid, node] of Object.entries(record.nodes ?? {})) {
    const meta = {
      ...node.meta,
      [metaHierarchyKey]: Records.getAncestorUuids(node)(record),
    } as ArenaRecordNode["meta"];
    nodes[uuid] = { ...node, meta };
  }
  return { ...record, nodes };
};

export const RecordNodesMetaHierarchy = {
  withNodesMetaHierarchy,
};
