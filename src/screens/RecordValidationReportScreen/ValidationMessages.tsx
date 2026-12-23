import { StyleSheet } from "react-native";

import {
  AlertIcon,
  DataVisualizerCellProps,
  HView,
  Text,
  VView,
} from "components";

import { ValidationItem } from "./types";

const styles = StyleSheet.create({
  cell: { flex: 1, paddingVertical: 8 },
  messages: { flex: 1, gap: 4, paddingVertical: 8 },
  messageRow: { alignItems: "center", gap: 8 },
  messageText: { flex: 1 },
});

type MessageProps = { text: string; warning?: boolean };

const Message = ({ text, warning = false }: MessageProps) => (
  <HView style={styles.messageRow}>
    <AlertIcon hasErrors={!warning} hasWarnings={warning} size={18} />
    <Text style={styles.messageText} variant="bodyMedium">
      {text}
    </Text>
  </HView>
);

export const ValidationMessagesCell = ({
  item,
}: DataVisualizerCellProps<ValidationItem>) => (
  <VView style={styles.messages}>
    {item.error && <Message text={item.error} />}
    {item.warning && <Message text={item.warning} warning />}
  </VView>
);

export const ValidationPathCell = ({
  item,
}: DataVisualizerCellProps<ValidationItem>) => (
  <Text style={styles.cell} variant="bodyMedium">
    {item.path}
  </Text>
);
