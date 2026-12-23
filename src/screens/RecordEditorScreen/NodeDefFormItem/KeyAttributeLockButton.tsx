import { IconButton } from "components";

import { useStyles } from "./styles";

type KeyAttributeLockButtonProps = {
  keyAttributeLocked: boolean;
  nodeDefName: string;
  onPress: () => void;
};

export const KeyAttributeLockButton = (props: KeyAttributeLockButtonProps) => {
  const { keyAttributeLocked, nodeDefName, onPress } = props;

  const styles = useStyles();

  return (
    <IconButton
      icon={keyAttributeLocked ? "lock-outline" : "lock-open-variant-outline"}
      mode="text"
      onPress={onPress}
      size={20}
      style={styles.headerIconButton}
      testID={`key-lock-button-${nodeDefName}`}
    />
  );
};
