import { aiMock } from '@/mocks/ai-mock';
import { Marquee } from '@animatereactnative/marquee';
import { Stagger } from '@animatereactnative/stagger';
import { useRouter } from "expo-router";
import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeOut,
  interpolate,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue
} from 'react-native-reanimated';
import { runOnJS } from 'react-native-worklets';

const { width } = Dimensions.get("window");
const _itemWidth = width * 0.62;
const _itemHeight = _itemWidth * 1.67;
const _spacing = 16;
const _itemSize = _itemWidth + _spacing;
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);
const _buttonColor = "#0277BD";
const _initialDelay = 200;
const _duration = 600;

function Item({
  image,
  index,
  offset,
}) {
  const _stylez = useAnimatedStyle(() => {
    const itemPosition = index * _itemSize - width - _itemSize / 2;
    const totalSize = aiMock.length * _itemSize;
    const range =
      ((itemPosition - (offset.value + totalSize * 1000)) % totalSize +
        width +
        _itemSize / 2);

    return {
      transform: [
        {
          rotate: `${interpolate(
            range,
            [-_itemSize, (width - _itemSize) / 2, width],
            [-3, 0, 3]
          )}deg`,
        },
      ],
    };
  });
  return (
    <Animated.View
      style={[
        {
          width: _itemWidth,
          height: _itemHeight,
        },
        _stylez,
      ]}
    >
      <Image source={{ uri: image }} style={{ flex: 1, borderRadius: 16 }} />
    </Animated.View>
  );
}

export default function WelcomePage() {
  const offset = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(1);
  const router = useRouter();

  useAnimatedReaction(
    () => {
      const floatIndex =
        Math.round((offset.value + width / 2) / _itemSize) % aiMock.length;
      return Math.abs(Math.floor(floatIndex));
    },
    (value) => {
      runOnJS(setActiveIndex)(value);
    }
  );

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000",
      }}
    >
      {/* --- Background Blurred Image --- */}
      <View
        style={[
          StyleSheet.absoluteFillObject,
          {
            opacity: 0.5,
          },
        ]}
      >
        <Animated.Image
          key={`image-${activeIndex}`}
          source={{ uri: aiMock[activeIndex] }}
          style={{ flex: 1 }}
          blurRadius={50}
          entering={FadeIn.duration(1000)}
          exiting={FadeOut.duration(1000)}
        />
      </View>

      {/* --- Image Carousel --- */}
      <Marquee spacing={_spacing} position={offset}>
        <Animated.View
          style={{ flexDirection: "row", gap: _spacing }}
          entering={FadeInUp.delay(500)
            .duration(1000)
            .easing(Easing.elastic(0.9))
            .withInitialValues({
              transform: [{ translateY: -_itemHeight / 2 }],
            })}
        >
          {aiMock.map((image, index) => (
            <Item
              key={`image-${index}`}
              image={image}
              index={index}
              offset={offset}
            />
          ))}
        </Animated.View>
      </Marquee>

      {/* --- Onboarding Text Section --- */}
            <Stagger
        initialEnteringDelay={1000}
        duration={_duration}
        stagger={_initialDelay}
        style={{
          flex: 0.5,
          paddingTop: _spacing * 2,
          alignItems: 'center',
          paddingHorizontal: _spacing,
          gap: _spacing,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 26, textAlign: 'center', lineHeight: 32 }}>
          Capture what inspires you,{'\n'}
          <Text style={{ fontWeight: 'bold' }}>and connect your world with others.</Text>
        </Text>

        <Text
          style={{
            color: 'rgba(255,255,255,0.7)',
            textAlign: 'center',
            paddingHorizontal: _spacing,
            fontSize: 18,
            opacity: 0.8,
          }}
        >
          Share in real time, feel every reaction, and create together seamlessly.
        </Text>

      </Stagger>


      {/* --- Get Started Button --- */}
      <AnimatedTouchable
        activeOpacity={0.8}
        entering={FadeInDown.springify().delay(_initialDelay + 400).damping(12)}
        onPress={() => { router.push("/(auth)/sign-in"); }}
        style={{ marginTop: _spacing * 2 }}
      >
        <View
          style={{
                height: 60,
                borderRadius: 12,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: _buttonColor,
                paddingHorizontal: _spacing * 8,
                paddingVertical: 15,
                shadowColor: '#BBDEFB',
                shadowOpacity: 0.1,
                shadowOffset: { width: 0, height: 4 },
                shadowRadius: 6,
                elevation: 4,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600", fontSize: 24 }}>
            Continue
          </Text>
        </View>
      </AnimatedTouchable>
    </View>
  );
}
