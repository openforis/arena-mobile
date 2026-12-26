import type { ReactElement } from "react";
import { StyleSheet } from "react-native";

import { View } from "components";
import { BaseStyles } from "utils/BaseStyles";

import { AppBar, type AppBarProps } from "./AppBar";

type Props = Pick<AppBarProps, "navigation" | "options"> & {
  children: ReactElement;
};

// app bar and screen are siblings, as in the native stack: on web the stack wraps the screen
// in a container below the header, and the drawer could not cover the app bar
export const PreviewRecordEditorLayout = (props: Props) => {
  const { children, navigation, options } = props;
  return (
    <View style={BaseStyles.flexOne}>
      <View style={styles.header}>
        <AppBar navigation={navigation} options={options} />
      </View>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  header: { zIndex: 1 },
});
