import React from "react";
import { ViewStyle } from "react-native";
import { Appbar as RNPAppbar } from "react-native-paper";

type Props = {
  backgroundColor?: ViewStyle["backgroundColor"];
  children?: React.ReactNode;
  elevated?: boolean;
  mode?: "small" | "medium" | "large" | "center-aligned";
};

export const AppBarHeader = (props: Props) => {
  const { backgroundColor, children, elevated, mode } = props;
  return (
    <RNPAppbar.Header
      elevated={elevated}
      mode={mode}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {children}
    </RNPAppbar.Header>
  );
};
