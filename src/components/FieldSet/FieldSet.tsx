import { StyleProp, TextStyle, View as RNView, ViewStyle } from "react-native";
import { useTheme } from "react-native-paper";

import { Text } from "../Text";
import { View } from "../View";

import styles from "./styles";

type Props = {
  headerKey?: string;
  headerStyle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

export const FieldSet = (props: Props) => {
  const { headerKey, headerStyle, style, children } = props;

  const { colors } = useTheme();
  const borderStyle = { borderColor: colors.outlineVariant };

  return (
    <View style={[styles.container, style]}>
      {/* the border is interrupted by the legend, that can stay transparent on any background */}
      <RNView style={styles.header}>
        <RNView style={styles.headerStart}>
          <RNView style={styles.headerHalf} />
          <RNView
            style={[styles.headerHalf, styles.borderTopStart, borderStyle]}
          />
        </RNView>
        <Text
          numberOfLines={1}
          style={[styles.legend, headerStyle]}
          textKey={headerKey}
        />
        <RNView style={styles.headerEnd}>
          <RNView style={styles.headerHalf} />
          <RNView
            style={[styles.headerHalf, styles.borderTopEnd, borderStyle]}
          />
        </RNView>
      </RNView>
      <RNView style={[styles.content, borderStyle]}>{children}</RNView>
    </View>
  );
};
