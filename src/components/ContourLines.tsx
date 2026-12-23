import { memo } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";

const width = 412;
const height = 420;
const summit = { x: 318, y: 96 };
const ringsCount = 13;
const ringsDistance = 34;
const pointsPerRing = 60;

// elevation contour of a hill: nested closed curves that never cross
const createContourPath = (ringIndex: number): string => {
  const radius = 16 + ringIndex * ringsDistance;
  const phase = ringIndex * 0.12;
  const points = Array.from({ length: pointsPerRing }, (_, index) => {
    const angle = (index / pointsPerRing) * Math.PI * 2;
    const wobble =
      1 +
      0.13 * Math.sin(angle * 2 + 0.6 + phase) +
      0.07 * Math.sin(angle * 3 - phase) +
      0.03 * Math.sin(angle * 5 + 1.5);
    const x = summit.x + Math.cos(angle) * radius * wobble * 1.15;
    const y = summit.y + Math.sin(angle) * radius * wobble * 0.85;
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
};

const paths = Array.from({ length: ringsCount }, (_, index) =>
  createContourPath(index),
);

type Props = { color: string };

// decorative topographic map lines, filling the parent view
export const ContourLines = memo(({ color }: Props) => (
  <View aria-hidden pointerEvents="none" style={StyleSheet.absoluteFill}>
    <Svg
      height="100%"
      preserveAspectRatio="xMaxYMin slice"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
    >
      {paths.map((path, index) => (
        <Path
          key={path}
          d={path}
          fill="none"
          stroke={color}
          // index contours, as in topographic maps
          strokeWidth={index % 4 === 0 ? 2 : 1}
        />
      ))}
    </Svg>
  </View>
));

ContourLines.displayName = "ContourLines";
