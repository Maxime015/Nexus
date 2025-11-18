import { aiMock } from '@/mocks/ai-mock';
import { Marquee } from '@animatereactnative/marquee';
import { Stagger } from '@animatereactnative/stagger';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import { useMemo } from 'react';
import { Dimensions, Platform, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeInLeft, FadeInRight, FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const _itemSize = Platform.OS === 'web' ? width * 0.1 : width * 0.45;
const _spacing = 8;
const _bgColor = 'rgba(18, 8, 51, 0.95)';
const _initialDelay = 200;
const _duration = 600;
const _buttonColor = '#0277BD';

const AnimatedPressable = Animated.createAnimatedComponent(TouchableOpacity);

function chunkArray(array, size) {
  const chunked_arr = [];
  let index = 0;
  while (index < array.length) {
    chunked_arr.push(array.slice(index, size + index));
    index += size;
  }
  return chunked_arr;
}

export default function LandingPage() {
  const images = useMemo(() => chunkArray(aiMock, Math.floor(aiMock.length / 3)), []);
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: '#0C0835', overflow: 'hidden' }}>
      <StatusBar barStyle={'light-content'} />
      <View style={{ flex: 1, overflow: 'hidden' }}>
        <View
          style={{
            flex: 1,
            gap: _spacing,
            transform: [
              {
                rotate: Platform.OS === 'web' ? '-2deg' : '-4deg',
              },
            ],
          }}
        >
          {images.map((column, columnIndex) => (
            <Marquee
              speed={Platform.OS === 'web' ? 1 : 0.5}
              spacing={_spacing}
              key={`marquee-${columnIndex}`}
              reverse={columnIndex % 2 !== 0}
            >
              <View style={{ flexDirection: 'row', gap: _spacing }}>
                {column.map((image, index) => (
                  <Animated.View
                    key={`image-for-column-${columnIndex}-${index}`}
                    entering={
                      columnIndex % 2 === 0
                        ? FadeInRight.duration(_duration).delay(
                            _initialDelay * (columnIndex + 1) + Math.random() * 100
                          )
                        : FadeInLeft.duration(_duration).delay(
                            _initialDelay * (columnIndex + 1) + Math.random() * 100
                          )
                    }
                    style={{
                      width: _itemSize,
                      aspectRatio: 1,
                      borderRadius: _spacing,
                    }}
                  >
                    <Animated.Image
                      source={{ uri: image }}
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: _spacing,
                      }}
                    />
                  </Animated.View>
                ))}
              </View>
            </Marquee>
          ))}
        </View>

        <LinearGradient
          colors={['#00000000', _bgColor, _bgColor]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          locations={[0, 0.7, 1]}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '15%',
          }}
          pointerEvents="none"
        />

        <LinearGradient
          colors={[_bgColor, _bgColor, '#00000000']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          locations={[0, Platform.OS === 'web' ? 0.1 : 0.3, 1]}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: Platform.OS === 'web' ? '25%' : '15%',
          }}
          pointerEvents="none"
        />
      </View>

      {/* ✅ Section Stagger avec wrappers animés */}
      <Stagger
        initialEnteringDelay={1000}
        duration={600}
        stagger={120}
        style={{
          flex: 0.5,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
          position: "relative",
          bottom: 35,
        }}
      >
        <Animated.View
          entering={FadeInUp.springify().delay(_initialDelay)}
        >
          <Text style={{ color: "white", fontWeight: "500", opacity: 0.7 }}>
            Welcome to
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.springify().delay(_initialDelay + 100)}
        >
          <Text
            style={{
              color: "white",
              fontSize: 32,
              fontWeight: "bold",
              marginBottom: 16,
            }}
          >
            Nexus
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.springify().delay(_initialDelay + 200)}
        >
          <Text
            style={{
              color: "white",
              opacity: 0.85,
              textAlign: "center",
              fontSize: 16,
              lineHeight: 22,
            }}
          >
            Connect, share, and react — every post comes alive in real time.
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.springify().delay(_initialDelay + 300).damping(12)}
          style={{ marginTop: _spacing * 2.5 }}
        >
          <AnimatedPressable
            onPress={() => { router.push("/welcome"); }}
          >
            <View
              style={{
                height: 60,
                borderRadius: 12,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: _buttonColor,
                paddingHorizontal: _spacing * 14,
                paddingVertical: 15,
                shadowColor: '#BBDEFB',
                shadowOpacity: 0.2,
                shadowOffset: { width: 0, height: 4 },
                shadowRadius: 6,
                elevation: 4,
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 24 }}>
                Get started
              </Text>
            </View>
          </AnimatedPressable>
        </Animated.View>
      </Stagger>
    </View>
  );
}