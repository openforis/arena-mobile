import { ArenaRecordNode, ArenaRecordNodesMap } from "@openforis/arena-core";
import { freeze } from "immer";

import { removeNodesFlags } from "./recordNodesFlags";

const createNode = (uuid: string): ArenaRecordNode =>
  ({
    uuid,
    nodeDefUuid: "def",
    recordUuid: "record",
    created: true,
    updated: true,
  }) as ArenaRecordNode;

describe("removeNodesFlags", () => {
  test("clears the status flags of the nodes", () => {
    const node = createNode("node1");
    removeNodesFlags({ [node.uuid]: node });
    expect(node.created).toBeUndefined();
    expect(node.updated).toBeUndefined();
  });

  test("skips the frozen nodes of the stored record", () => {
    const frozenNode = freeze(createNode("frozen"));
    const node = createNode("node2");
    const nodes: ArenaRecordNodesMap = {
      [frozenNode.uuid]: frozenNode,
      [node.uuid]: node,
    };
    expect(() => removeNodesFlags(nodes)).not.toThrow();
    expect(node.updated).toBeUndefined();
  });
});
