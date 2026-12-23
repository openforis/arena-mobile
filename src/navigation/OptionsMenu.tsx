import { useMemo } from "react";
import { BackHandler } from "react-native";
import { useNavigator } from "navigation/navigator";
import * as WebBrowser from "expo-web-browser";

import { Surveys } from "@openforis/arena-core";

import { AppBarAction, Divider, Menu, MenuItem } from "components";
import { useScreenKey } from "hooks";
import { screenKeys } from "screens";
import {
  ConfirmActions,
  DataEntryActions,
  DataEntrySelectors,
  SurveySelectors,
  useAppDispatch,
} from "state";
import { Environment, URLs } from "utils";

import { UserSummary } from "./UserSummary";

type Props = {
  iconColor?: string;
  onDismiss: () => void;
  toggleMenu: () => void;
  visible?: boolean;
};

export const OptionsMenu = (props: Props) => {
  const { iconColor, toggleMenu, visible = false, onDismiss } = props;

  const dispatch = useAppDispatch();
  const navigator = useNavigator();
  const screenKey = useScreenKey();
  const editingRecord =
    DataEntrySelectors.useIsEditingRecord() &&
    screenKey === screenKeys.recordEditor;
  const survey = SurveySelectors.useCurrentSurvey();
  const lang = SurveySelectors.useCurrentSurveyPreferredLang();
  const fieldManualUrl = survey
    ? URLs.toHttpUrlOrNull(Surveys.getFieldManualLink(lang)(survey))
    : null;

  const anchor = useMemo(
    () => (
      <AppBarAction
        color={iconColor}
        icon="dots-vertical"
        onPress={toggleMenu}
        testID="app-bar-options-menu-button"
      />
    ),
    [iconColor, toggleMenu],
  );

  if (!visible) {
    return anchor;
  }

  return (
    <Menu anchor={anchor} onDismiss={onDismiss} visible>
      <UserSummary
        navigator={navigator}
        onButtonPress={() => toggleMenu()}
        profileIconSize={40}
        showLogoutButton={false}
      />

      <Divider />

      {!editingRecord && (
        <MenuItem
          icon="view-list"
          onPress={() => {
            navigator.navigateToSurveysList();
          }}
          title="surveys:title"
          toggleMenu={toggleMenu}
        />
      )}
      {editingRecord && (
        <>
          <MenuItem
            icon="view-list"
            onPress={() => {
              dispatch(DataEntryActions.navigateToRecordsList({ navigator }));
            }}
            title="dataEntry:listOfRecords"
            toggleMenu={toggleMenu}
          />
          {fieldManualUrl && (
            <MenuItem
              icon="help"
              onPress={() => {
                WebBrowser.openBrowserAsync(fieldManualUrl);
              }}
              title="surveys:fieldManual"
              toggleMenu={toggleMenu}
            />
          )}
        </>
      )}
      <Divider />
      <MenuItem
        icon="map-marker-down"
        onPress={() => {
          navigator.navigateToOfflineMaps();
        }}
        title="offlineMaps:title"
        toggleMenu={toggleMenu}
      />
      <MenuItem
        icon="cog"
        onPress={() => {
          navigator.navigateToSettings();
        }}
        title="settings:title"
        toggleMenu={toggleMenu}
      />
      <MenuItem
        icon="information-outline"
        onPress={() => {
          navigator.navigateToAbout();
        }}
        title="common:about"
        toggleMenu={toggleMenu}
      />
      {Environment.isAndroid && (
        <>
          <Divider />
          <MenuItem
            icon="exit-to-app"
            onPress={() => {
              dispatch(
                ConfirmActions.show({
                  titleKey: "app:confirmExit.title",
                  confirmButtonTextKey: "common:exit",
                  messageKey: "app:confirmExit.message",
                  onConfirm: BackHandler.exitApp,
                }),
              );
            }}
            title="common:exit"
            toggleMenu={toggleMenu}
          />
        </>
      )}
    </Menu>
  );
};
