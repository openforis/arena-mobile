import { ComponentProps, useMemo } from "react";
import {
  SegmentedButtons as RNPSegmentedButtons,
  useTheme,
} from "react-native-paper";
import { StyleProp, ViewStyle } from "react-native";

import { useTranslation } from "localization";

type ButtonItem = {
  // an icon name or a function rendering it (e.g. a loading indicator)
  icon?: ComponentProps<typeof RNPSegmentedButtons>["buttons"][number]["icon"];
  label?: string;
  labelParams?: Record<string, unknown>;
  value: string;
};

type Props = {
  buttons: ButtonItem[];
  onChange: (value: string) => void;
  style?: StyleProp<ViewStyle>;
  value?: string | null;
};

export const SegmentedButtons = (props: Props) => {
  const { buttons, onChange, style, value } = props;

  const { t } = useTranslation();
  const theme = useTheme();

  const buttonsTheme = useMemo(
    () => ({
      colors: {
        secondaryContainer: theme.colors.primary,
        onSecondaryContainer: theme.colors.onPrimary,
      },
    }),
    [theme],
  );

  return (
    <RNPSegmentedButtons
      buttons={buttons.map(({ icon, label, labelParams, value }) => ({
        icon,
        label: t(label, labelParams),
        value,
      }))}
      onValueChange={onChange}
      style={style}
      theme={buttonsTheme}
      value={value as string}
    />
  );
};
