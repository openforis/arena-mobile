import { useCallback, useMemo, useState } from "react";
import { StyleProp, ViewStyle } from "react-native";

import { Button, ButtonMode } from "./Button";
import { IconButton } from "./IconButton";
import { Menu } from "./Menu";
import { MenuItem } from "./MenuItem";

export type MenuButtonItem = {
  key: string;
  disabled?: boolean;
  icon?: string;
  label: string;
  labelIsI18nKey?: boolean;
  onPress?: () => void;
  keepMenuOpenOnPress?: boolean;
};

type Props = {
  anchorPosition?: "top" | "bottom";
  icon?: string;
  items: MenuButtonItem[];
  label?: string;
  menuStyle?: StyleProp<ViewStyle>;
  mode?: ButtonMode;
  testID?: string;
};

export const MenuButton = (props: Props) => {
  const {
    anchorPosition = "bottom",
    icon,
    items,
    label,
    menuStyle,
    mode,
    testID,
  } = props;

  const [menuVisible, setMenuVisible] = useState(false);

  const openMenu = useCallback(() => {
    setMenuVisible(true);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuVisible(false);
  }, []);

  const anchor = useMemo(
    () =>
      label ? (
        <Button
          avoidMultiplePress={false}
          icon={icon}
          mode={mode}
          onPress={openMenu}
          testID={testID}
          textKey={label}
        />
      ) : (
        <IconButton
          avoidMultiplePress={false}
          icon={icon}
          onPress={openMenu}
          testID={testID}
        />
      ),
    [icon, label, mode, openMenu, testID],
  );

  if (!menuVisible) {
    return anchor;
  }

  return (
    <Menu
      anchor={anchor}
      anchorPosition={anchorPosition}
      onDismiss={closeMenu}
      style={menuStyle}
      visible
    >
      {items.map(
        ({
          key,
          disabled,
          icon,
          label,
          labelIsI18nKey,
          onPress,
          keepMenuOpenOnPress = false,
        }) => (
          <MenuItem
            key={key}
            disabled={disabled}
            icon={icon}
            titleIsI18nKey={labelIsI18nKey}
            onPress={() => {
              if (!keepMenuOpenOnPress) {
                closeMenu();
              }
              onPress?.();
            }}
            title={label}
          />
        ),
      )}
    </Menu>
  );
};
