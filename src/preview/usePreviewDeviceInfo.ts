import { useLayoutEffect } from "react";
import { useWindowDimensions } from "react-native";

import { DeviceInfoActions, useAppDispatch } from "state";

import { getPreviewDeviceInfo } from "./previewDeviceInfo";

export const usePreviewDeviceInfo = () => {
  const dispatch = useAppDispatch();
  const { width, height } = useWindowDimensions();

  useLayoutEffect(() => {
    dispatch(
      DeviceInfoActions.updateLayout(getPreviewDeviceInfo({ width, height })),
    );
  }, [dispatch, height, width]);
};
