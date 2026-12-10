import { useMemo } from "react";
import { ImageStyle, StyleProp, StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { CloseIconButton } from "./CloseIconButton";
import { Image } from "./Image";
import { BaseModal } from "./Modal";

const minScale = 1;
const maxScale = 5;
const doubleTapScale = 2.5;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  content: { flex: 1 },
  imageContainer: { flex: 1 },
  image: { width: "100%", height: "100%", resizeMode: "contain" },
  closeButton: { position: "absolute", right: 8, top: 8 },
});

type Props = {
  defaultExtension?: string;
  imageUri: string;
  onClose: () => void;
};

// image shown in full screen; pinch or double tap to zoom, drag to pan when zoomed
export const FullScreenImageViewer = (props: Props) => {
  const { defaultExtension, imageUri, onClose } = props;

  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  const source = useMemo(() => ({ uri: imageUri }), [imageUri]);

  const gesture = useMemo(() => {
    const reset = () => {
      "worklet";
      scale.set(withTiming(1));
      savedScale.set(1);
      translateX.set(withTiming(0));
      translateY.set(withTiming(0));
      savedTranslateX.set(0);
      savedTranslateY.set(0);
    };
    const pinch = Gesture.Pinch()
      .onUpdate((event) => {
        scale.set(
          Math.min(
            maxScale,
            Math.max(minScale * 0.5, savedScale.get() * event.scale),
          ),
        );
      })
      .onEnd(() => {
        if (scale.get() <= minScale) {
          reset();
        } else {
          savedScale.set(scale.get());
        }
      });
    const pan = Gesture.Pan()
      .averageTouches(true)
      .onUpdate((event) => {
        if (savedScale.get() <= minScale) return;
        translateX.set(savedTranslateX.get() + event.translationX);
        translateY.set(savedTranslateY.get() + event.translationY);
      })
      .onEnd(() => {
        savedTranslateX.set(translateX.get());
        savedTranslateY.set(translateY.get());
      });
    const doubleTap = Gesture.Tap()
      .numberOfTaps(2)
      .onEnd(() => {
        if (savedScale.get() > minScale) {
          reset();
        } else {
          scale.set(withTiming(doubleTapScale));
          savedScale.set(doubleTapScale);
        }
      });
    return Gesture.Simultaneous(pinch, pan, doubleTap);
  }, [
    savedScale,
    savedTranslateX,
    savedTranslateY,
    scale,
    translateX,
    translateY,
  ]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.get() },
      { translateY: translateY.get() },
      { scale: scale.get() },
    ],
  }));

  return (
    <BaseModal onDismiss={onClose} safeAreaStyle={styles.container}>
      <View style={styles.content}>
        <GestureDetector gesture={gesture}>
          <Animated.View style={[styles.imageContainer, animatedStyle]}>
            <Image
              defaultExtension={defaultExtension}
              source={source}
              style={styles.image as StyleProp<ImageStyle>}
            />
          </Animated.View>
        </GestureDetector>
        <CloseIconButton
          onPress={onClose}
          style={styles.closeButton}
          testID="full-screen-image-close-button"
        />
      </View>
    </BaseModal>
  );
};
