import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { ScrollView, type ScrollViewInstance } from "react-native";

import { useIsTextDirectionRtl } from "localization";
import { DataEntryActions } from "state/dataEntry/actions";
import { DataEntrySelectors } from "state/dataEntry/selectors";
import { useAppDispatch } from "state/storeHooks";
import { log } from "utils";

import { BreadcrumbItem } from "./BreadcrumbItem";
import { BreadcrumbItemData, useBreadcrumbItems } from "./useBreadcrumbItems";

import styles from "./styles";

export const Breadcrumbs = () => {
  log.debug(`rendering Breadcrumbs`);
  const dispatch = useAppDispatch();
  const isRtl = useIsTextDirectionRtl();
  const scrollViewRef = useRef<ScrollViewInstance>(null);

  const currentPageEntity = DataEntrySelectors.useCurrentPageEntity();
  const { entityDef } = currentPageEntity;
  const entityDefUuid = entityDef.uuid;

  useEffect(() => {
    // scroll to the end (right) when selected entity changes
    scrollViewRef?.current?.scrollToEnd({ animated: true });
  }, [entityDefUuid]);

  // the current item can become wider (e.g. when its keys are filled)
  const onContentSizeChange = useCallback(
    () => scrollViewRef.current?.scrollToEnd({ animated: false }),
    [],
  );

  const items = useBreadcrumbItems();

  const onItemPress = useCallback(
    (pageEntityItem: BreadcrumbItemData) => {
      dispatch(DataEntryActions.selectCurrentPageEntity(pageEntityItem));
    },
    [dispatch],
  );

  const scrollViewStyle = useMemo(
    () => [styles.scrollView, isRtl ? styles.scrollViewRtl : undefined],
    [isRtl],
  );

  return (
    <ScrollView
      contentContainerStyle={styles.scrollViewContent}
      horizontal
      onContentSizeChange={onContentSizeChange}
      ref={scrollViewRef}
      showsHorizontalScrollIndicator={false}
      style={scrollViewStyle}
    >
      {items.map((item, index) => (
        <BreadcrumbItem
          key={item.entityDefUuid}
          isLastItem={index === items.length - 1}
          item={item}
          onItemPress={onItemPress}
        />
      ))}
    </ScrollView>
  );
};
