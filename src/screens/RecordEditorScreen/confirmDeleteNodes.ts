import { ArenaUuid } from "@openforis/arena-core";

export type ConfirmDeleteNodesParams = {
  messageKey: string;
  nodeUuids: ArenaUuid[];
  skipConfirm?: boolean;
};

// resolves to true when the nodes have been deleted
export const confirmDeleteNodes = async ({
  confirm,
  deleteNodes,
  messageKey,
  nodeUuids,
  skipConfirm = false,
}: ConfirmDeleteNodesParams & {
  confirm: (params: { messageKey: string }) => Promise<unknown>;
  deleteNodes: (nodeUuids: ArenaUuid[]) => void;
}): Promise<boolean> => {
  if (!skipConfirm && !(await confirm({ messageKey }))) {
    return false;
  }
  deleteNodes(nodeUuids);
  return true;
};
