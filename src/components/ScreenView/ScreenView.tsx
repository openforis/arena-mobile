import { StyleProp, ViewStyle } from "react-native";

import { ScrollView } from "../ScrollView";

import appStyles from "theme/appStyles";

type Props = {
  children?: React.ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  // no padding around the content
  fullBleed?: boolean;
};

export const ScreenView = ({
  children,
  contentContainerStyle,
  fullBleed = false,
}: Props) => (
  <ScrollView
    style={fullBleed ? appStyles.container : appStyles.screenContainer}
    contentContainerStyle={contentContainerStyle}
  >
    {children}
  </ScrollView>
);
