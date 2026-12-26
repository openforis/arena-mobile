import { useMemo } from "react";
import { StyleSheet } from "react-native";

import { DeviceInfoSelectors } from "state/deviceInfo";
import { useAppTheme } from "theme";
import { PreviewMode } from "utils/PreviewMode";

const determineContainerFlex = ({ isPhone = true }) => (isPhone ? 0.9 : 1);

// phone: the drawer covers the app bar, but not the status bar (missing in the web preview)
const determineContainerMarginTop = ({ isPhone = true }) =>
  isPhone && !PreviewMode.isActive ? 40 : 0;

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
          marginTop: determineContainerMarginTop({ isPhone }),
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
