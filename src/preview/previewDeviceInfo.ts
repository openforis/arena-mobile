import { DeviceType } from "expo-device";

import { ScreenOrientation } from "model/ScreenOrientation";

// same breakpoint used by Android (sw600dp)
const tabletMinShortestSide = 600;

type WindowSize = { width: number; height: number };

// the browser always reports a desktop device: phone or tablet is given by the size of the preview frame
export const getPreviewDeviceInfo = ({ width, height }: WindowSize) => ({
  deviceType:
    Math.min(width, height) >= tabletMinShortestSide
      ? DeviceType.TABLET
      : DeviceType.PHONE,
  orientation:
    width > height
      ? ScreenOrientation.keys.LANDSCAPE_LEFT
      : ScreenOrientation.keys.PORTRAIT_UP,
});
