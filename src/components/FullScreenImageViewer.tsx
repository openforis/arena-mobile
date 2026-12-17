import { useEffect, useMemo } from "react";
import { ImageStyle, StyleProp, StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { CloseIconButton } from "./CloseIconButton";
import { Image } from "./Image";
import { BaseModal } from "./Modal";

const minScale = 1;
const maxScale = 5;
const doubleTapScale = 2.5;
// horizontal drag (in pixels) or speed that shows the next / previous image
const swipeMinDistance = 80;
const swipeMinVelocity = 500;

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
  onNext?: () => void;
  onPrevious?: () => void;
};

// image shown in full screen; pinch or double tap to zoom, drag to pan when zoomed, swipe to show the next / previous image when not zoomed
export const FullScreenImageViewer = (props: Props) => {
  const { defaultExtension, imageUri, onClose, onNext, onPrevious } = props;

  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);
  const swiping = useSharedValue(false);

  // new image (next / previous): not zoomed
  useEffect(() => {
    scale.set(1);
    savedScale.set(1);
    translateX.set(0);
    translateY.set(0);
    savedTranslateX.set(0);
    savedTranslateY.set(0);
  }, [
    imageUri,
    savedScale,
    savedTranslateX,
    savedTranslateY,
    scale,
    translateX,
    translateY,
  ]);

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
        if (savedScale.get() <= minScale) {
          // not zoomed: the image follows the finger horizontally (swipe)
          swiping.set(event.numberOfPointers === 1 && scale.get() <= minScale);
          translateX.set(swiping.get() ? event.translationX : 0);
          return;
        }
        translateX.set(savedTranslateX.get() + event.translationX);
        translateY.set(savedTranslateY.get() + event.translationY);
      })
      .onEnd((event) => {
        if (savedScale.get() <= minScale) {
          if (swiping.get()) {
            const { translationX, velocityX } = event;
            const toPrevious =
              translationX > swipeMinDistance || velocityX > swipeMinVelocity;
            const toNext =
              translationX < -swipeMinDistance || velocityX < -swipeMinVelocity;
            if (toNext && onNext) {
              scheduleOnRN(onNext);
            } else if (toPrevious && onPrevious) {
              scheduleOnRN(onPrevious);
            }
          }
          swiping.set(false);
          translateX.set(withTiming(0));
          return;
        }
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
    onNext,
    onPrevious,
    savedScale,
    savedTranslateX,
    savedTranslateY,
    scale,
    swiping,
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
