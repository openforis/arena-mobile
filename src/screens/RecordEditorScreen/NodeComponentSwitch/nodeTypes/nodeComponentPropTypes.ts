import type { ArenaAnyNodeDef } from "@openforis/arena-core";
import type { StyleProp, ViewStyle } from "react-native";
import { ArenaUuid } from "@openforis/arena-core";

export type NodeComponentProps<N extends ArenaAnyNodeDef = ArenaAnyNodeDef> = {
  nodeDef: N;
  nodeUuid?: ArenaUuid;
  parentNodeUuid?: ArenaUuid;
  style?: StyleProp<ViewStyle>;
  // false: the value can only be deleted, not replaced (values of a multiple attribute but the last one)
  valueReplaceable?: boolean;
  wrapperStyle?: StyleProp<ViewStyle>;
};
