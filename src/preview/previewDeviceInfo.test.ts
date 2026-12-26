import { DeviceType } from "expo-device";

import { ScreenOrientation } from "model/ScreenOrientation";

import { getPreviewDeviceInfo } from "./previewDeviceInfo";

jest.mock("expo-device", () => ({ DeviceType: { PHONE: 1, TABLET: 2 } }));

const { LANDSCAPE_LEFT, PORTRAIT_UP } = ScreenOrientation.keys;

describe("getPreviewDeviceInfo", () => {
  test.each([
    ["phone", 390, 780, DeviceType.PHONE, PORTRAIT_UP],
    ["rotated phone", 780, 390, DeviceType.PHONE, LANDSCAPE_LEFT],
    ["tablet", 768, 1024, DeviceType.TABLET, PORTRAIT_UP],
    ["rotated tablet", 1024, 768, DeviceType.TABLET, LANDSCAPE_LEFT],
  ])("%s", (_description, width, height, deviceType, orientation) => {
    expect(getPreviewDeviceInfo({ width, height })).toEqual({
      deviceType,
      orientation,
    });
  });
});
