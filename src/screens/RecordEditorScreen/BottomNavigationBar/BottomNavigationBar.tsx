import React, { memo, useCallback } from "react";

import { NodeDefs } from "@openforis/arena-core";

import { NavigateToRecordsListButton } from "appComponents/NavigateToRecordsListButton";
import { type ButtonIconPosition, HView, IconButton, View } from "components";
import { TextDirection, useTextDirection } from "localization";
import { DataEntryActions, DataEntrySelectors, useAppDispatch } from "state";
import { log } from "utils";

import { NodePageNavigationButton } from "./NodePageNavigationButton";
import { SingleNodeNavigationButton } from "./SingleNodeNavigationButton";
import { useBottomNavigationBar } from "./useBottomNavigationBar";

import { useStyles } from "./styles";

const { ltr, rtl } = TextDirection;

const prevIconByTextDirection = {
  [ltr]: "chevron-left",
  [rtl]: "chevron-right",
};

const prevButtonIconPositionByTextDirection: Record<
  TextDirection,
  ButtonIconPosition
> = {
  [ltr]: "left",
  [rtl]: "right",
};

const nextIconByTextDirection = {
  [ltr]: "chevron-right",
  [rtl]: "chevron-left",
};

const nextButtonIconPositionByTextDirection: Record<
  TextDirection,
  ButtonIconPosition
> = {
  [ltr]: "right",
  [rtl]: "left",
};

// Delay the dispatch to allow current attribute update to complete)
const entityCreationDelay = 500;

export const BottomNavigationBar = memo(() => {
  const styles = useStyles();
  const dispatch = useAppDispatch();
  const textDirection = useTextDirection();
  const prevButtonIconPosition =
    prevButtonIconPositionByTextDirection[textDirection];
  const prevButtonStyle =
    textDirection === ltr ? styles.leftButton : styles.rightButton;
  const nextButtonIcon = nextIconByTextDirection[textDirection];
  const nextButtonIconPosition =
    nextButtonIconPositionByTextDirection[textDirection];
  const nextButtonStyle =
    textDirection === ltr ? styles.rightButton : styles.leftButton;

  const currentEntityPointer = DataEntrySelectors.useCurrentPageEntity();
  const { entityDef } = currentEntityPointer;

  log.debug(`rendering BottomNavigationBar for ${NodeDefs.getName(entityDef)}`);
  const {
    activeChildIndex,
    listOfRecordsButtonVisible,
    newButtonVisible,
    nextEntityPointer,
    nextPageButtonVisible,
    nextSingleNodeButtonVisible,
    prevEntityPointer,
    prevPageButtonVisible,
    prevSingleNodeButtonVisible,
  } = useBottomNavigationBar();

  const onNewPress = useCallback(() => {
    dispatch(DataEntryActions.addNewEntity({ delay: entityCreationDelay }));
  }, [dispatch]);

  const prevButtonGoesToList =
    prevEntityPointer?.entityDef === entityDef && !prevEntityPointer.entityUuid;
  const prevButtonIcon = prevButtonGoesToList
    ? "format-list-bulleted"
    : prevIconByTextDirection[textDirection];

  return (
    <HView style={styles.container}>
      <View style={styles.buttonContainer}>
        {listOfRecordsButtonVisible && <NavigateToRecordsListButton />}

        {prevPageButtonVisible && (
          <NodePageNavigationButton
            icon={prevButtonIcon}
            iconPosition={prevButtonIconPosition}
            entityPointer={prevEntityPointer!}
            mode="contained-tonal"
            style={prevButtonStyle}
          />
        )}
        {prevSingleNodeButtonVisible && (
          <SingleNodeNavigationButton
            icon={prevButtonIcon}
            iconPosition={prevButtonIconPosition}
            childDefIndex={activeChildIndex - 1}
            mode="contained-tonal"
            style={prevButtonStyle}
          />
        )}
      </View>

      {newButtonVisible && (
        <IconButton
          avoidMultiplePress
          icon="plus"
          mode="contained"
          multiplePressAvoidanceTimeout={entityCreationDelay + 200}
          onPress={onNewPress}
          selected
        />
      )}

      <View style={styles.buttonContainer}>
        {nextPageButtonVisible && (
          <NodePageNavigationButton
            icon={nextButtonIcon}
            iconPosition={nextButtonIconPosition}
            entityPointer={nextEntityPointer!}
            style={nextButtonStyle}
          />
        )}
        {nextSingleNodeButtonVisible && (
          <SingleNodeNavigationButton
            icon={nextButtonIcon}
            iconPosition={nextButtonIconPosition}
            childDefIndex={activeChildIndex + 1}
            style={nextButtonStyle}
          />
        )}
      </View>
    </HView>
  );
});

BottomNavigationBar.displayName = "BottomNavigationBar";
