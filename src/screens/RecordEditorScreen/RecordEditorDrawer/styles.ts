import { useMemo } from "react";
import { StyleSheet } from "react-native";

import { DeviceInfoSelectors } from "state/deviceInfo";
import { useAppTheme } from "theme";

const determineContainerFlex = ({ isPhone = true }) => (isPhone ? 0.9 : 1);

export const useStyles = () => {
  const theme = useAppTheme();
  const isPhone = DeviceInfoSelectors.useIsPhone();

  return useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: determineContainerFlex({ isPhone }),
          backgroundColor: theme.colors.surface,
          borderRadius: 24,
          gap: 12,
          marginTop: 40,
          paddingVertical: 12,
          paddingHorizontal: 16,
        },
        titleContainer: {
          backgroundColor: "transparent",
          alignItems: "center",
        },
        titleText: {
          flex: 1,
        },
        closeButton: {},
        buttonBar: {
          alignItems: "center",
          borderTopColor: theme.colors.outlineVariant,
          borderTopWidth: 1,
          justifyContent: "space-between",
          paddingTop: 12,
          width: "100%",
        },
      }),
    [isPhone, theme],
  );
};
