import { memo } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Rect } from "react-native-svg";

const width = 412;
const height = 420;
const columnsCount = 14;
const rowsCount = 8;
const cellDistance = 30;
const cellSize = 24;
const fadeDistance = 8;
const minVisibleOpacity = 0.012;

// pseudo-random but stable value between 0 and 1
const getCellNoise = (row: number, column: number): number =>
  Math.abs(Math.sin(column * 12.9898 + row * 78.233) * 43758.5453) % 1;

// column 0 is the rightmost one: cells fade out from the top right corner
const getCellOpacity = (row: number, column: number): number => {
  const distance = Math.hypot(column * 0.75, row * 1.15);
  const fade = Math.max(0, 1 - distance / fadeDistance);
  return fade * (0.06 + getCellNoise(row, column) * 0.24);
};

const cells = Array.from({ length: rowsCount * columnsCount }, (_, index) => {
  const row = Math.floor(index / columnsCount);
  const column = index % columnsCount;
  return {
    key: `${row}-${column}`,
    x: width - (column + 1) * cellDistance + 3,
    y: row * cellDistance - 6,
    opacity: getCellOpacity(row, column),
  };
}).filter(({ opacity }) => opacity > minVisibleOpacity);

type Props = { color: string };

// decorative squares, as in the Arena logo, filling the parent view
export const PixelMosaic = memo(({ color }: Props) => (
  <View aria-hidden pointerEvents="none" style={StyleSheet.absoluteFill}>
    <Svg
      height="100%"
      preserveAspectRatio="xMaxYMin slice"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
    >
      {cells.map(({ key, opacity, x, y }) => (
        <Rect
          key={key}
          fill={color}
          fillOpacity={opacity}
          height={cellSize}
          width={cellSize}
          x={x}
          y={y}
        />
      ))}
    </Svg>
  </View>
));

PixelMosaic.displayName = "PixelMosaic";
