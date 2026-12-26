import React, { useCallback, useEffect, useState } from "react";
import { LayoutChangeEvent, Pressable, View as RNView } from "react-native";
import { useNavigator } from "navigation/navigator";
import MenuDrawer from "react-native-side-drawer";

import { HView, Text, VView, View } from "components";
import { useIsTextDirectionRtl } from "localization";
import { RecordEditViewMode } from "model";
import { useBackHandler, useNavigationIsFocused } from "hooks";
import { log } from "utils";
import {
  DataEntryActions,
  DataEntrySelectors,
  DeviceInfoSelectors,
  PositionTrackingActions,
  SettingsSelectors,
  SurveyOptionsSelectors,
  useAppDispatch,
} from "state";

import { BottomNavigationBar } from "./BottomNavigationBar";
import {
  PositionTrackingBar,
  usePositionTrackingPauseOnBackground,
} from "./PositionTrackingBar";
import { RecordPageForm } from "./RecordPageForm";
import { RecordEditorDrawer } from "./RecordEditorDrawer";
import { RecordNodesCarousel } from "./RecordNodesCarousel";
import { StatusBar } from "./StatusBar";
import { useUpdateRecordUserDependents } from "./useUpdateRecordUserDependents";

import styles from "./styles";

export const RecordEditorScreen = () => {
  log.debug(`rendering RecordEditorScreen`);
  const dispatch = useAppDispatch();
  const pageSelectorOpen = DataEntrySelectors.useIsRecordPageSelectorMenuOpen();
  const viewMode = SurveyOptionsSelectors.useRecordEditViewMode();
  const showStatusBar = SettingsSelectors.useShowStatusBar();
  const navigator = useNavigator();
  const isNavigationFocused = useNavigationIsFocused();
  const isRtl = useIsTextDirectionRtl();
  // the record is read-only while auto-sync merges it with its server copy - see
  // DataEntrySelectors.selectCanEditRecord
  const recordSyncInProgress = DataEntrySelectors.useRecordSyncInProgress();
  const recordReadOnly = DataEntrySelectors.useIsRecordReadOnly();

  const onBack = useCallback(() => {
    if (isNavigationFocused) {
      dispatch(DataEntryActions.navigateToRecordsList({ navigator }));
      return true; // the event will not be bubbled up & no other back action will execute
    }
    return false;
  }, [dispatch, isNavigationFocused, navigator]);

  useBackHandler(onBack);
  usePositionTrackingPauseOnBackground();
  useUpdateRecordUserDependents();

  // editor closed without the "go to list of records" confirm (e.g. iOS swipe back): tracking is stopped
  useEffect(
    () => () => {
      void dispatch(PositionTrackingActions.closeTrack());
    },
    [dispatch],
  );

  const isPhone = DeviceInfoSelectors.useIsPhone();

  // MenuDrawer is as high as the window: without this height, its bottom would be cut off by the app bar height
  const [drawerHeight, setDrawerHeight] = useState<number | undefined>();
  const onDrawerContainerLayout = useCallback(
    (event: LayoutChangeEvent) =>
      setDrawerHeight(event.nativeEvent.layout.height),
    [],
  );

  const onInternalContainerPress = useCallback(() => {
    if (isPhone) {
      dispatch(DataEntryActions.toggleRecordPageMenuOpen);
    }
  }, [dispatch, isPhone]);

  const veryInternalContainer = (
    <VView
      fullFlex
      pointerEvents={
        // prevent user interaction with internal container when drawer is open
        isPhone && pageSelectorOpen ? "none" : undefined
      }
    >
      <PositionTrackingBar />
      {recordSyncInProgress && (
        <Text
          style={styles.syncInProgressBanner}
          textKey="dataEntry:autoSync.recordSyncInProgress"
          variant="bodySmall"
        />
      )}
      {recordReadOnly && (
        <Text
          style={styles.syncInProgressBanner}
          textKey="dataEntry:recordReadOnlyOfAnotherUserGroup"
          variant="bodySmall"
        />
      )}
      {viewMode === RecordEditViewMode.form ? (
        <RecordPageForm />
      ) : (
        <RecordNodesCarousel />
      )}
      {showStatusBar && <StatusBar />}
      <BottomNavigationBar />
    </VView>
  );

  const internalContainer = isPhone ? (
    <Pressable
      // when accessible, iOS (VoiceOver) hides all the elements inside it
      accessible={pageSelectorOpen}
      disabled={!pageSelectorOpen}
      onPress={onInternalContainerPress}
      pointerEvents={pageSelectorOpen ? undefined : "auto"}
      style={styles.internalContainer}
    >
      {veryInternalContainer}
    </Pressable>
  ) : (
    veryInternalContainer
  );

  if (isPhone) {
    return (
      <RNView onLayout={onDrawerContainerLayout} style={styles.drawerContainer}>
        <MenuDrawer
          animationTime={250}
          drawerContent={<RecordEditorDrawer height={drawerHeight} />}
          drawerPercentage={75}
          opacity={0.4}
          open={pageSelectorOpen}
          overlay
          position={isRtl ? "right" : "left"}
        >
          {internalContainer}
        </MenuDrawer>
      </RNView>
    );
  }
  return (
    <HView style={styles.externalContainerInTablet}>
      {pageSelectorOpen && (
        <View style={styles.drawerWrapperInTablet}>
          <RecordEditorDrawer />
        </View>
      )}
      <View
        style={
          pageSelectorOpen
            ? styles.internalContainerWrapperInTabletPageSelectorOpen
            : styles.internalContainerWrapperInTablet
        }
      >
        {internalContainer}
      </View>
    </HView>
  );
};
