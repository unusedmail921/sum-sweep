import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated, useWindowDimensions } from 'react-native';

const CONFETTI_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
const PARTICLE_COUNT = 32;

interface Particle {
  x: number;
  y: Animated.Value;
  opacity: Animated.Value;
  rotation: Animated.Value;
  scale: Animated.Value;
  color: string;
  size: number;
}

export const Celebration: React.FC = () => {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const particles = useRef<Particle[]>(
    Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: (screenWidth / (PARTICLE_COUNT + 1)) * (i + 1) + (Math.random() * 20 - 10),
      y: new Animated.Value(screenHeight * 0.4),
      opacity: new Animated.Value(1),
      rotation: new Animated.Value(0),
      scale: new Animated.Value(Math.random() * 0.5 + 0.8),
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      size: Math.random() * 8 + 8,
    })),
  ).current;

  useEffect(() => {
    const animations = particles.map((p) => {
      const dropDistance = screenHeight * (0.5 + Math.random() * 0.4);
      return Animated.parallel([
        Animated.timing(p.y, {
          toValue: dropDistance,
          duration: 2200 + Math.random() * 800,
          useNativeDriver: true,
        }),
        Animated.timing(p.rotation, {
          toValue: Math.PI * (2 + Math.random() * 4),
          duration: 2400,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.delay(1600),
          Animated.timing(p.opacity, {
            toValue: 0,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      ]);
    });

    Animated.parallel(animations).start();
  }, [particles, screenHeight]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {particles.map((p, idx) => {
        const spin = p.rotation.interpolate({
          inputRange: [0, Math.PI * 4],
          outputRange: ['0deg', '720deg'],
        });

        return (
          <Animated.View
            key={idx}
            style={[
              styles.particle,
              {
                left: p.x,
                width: p.size,
                height: p.size * 1.5,
                backgroundColor: p.color,
                opacity: p.opacity,
                transform: [
                  { translateY: p.y },
                  { rotate: spin },
                  { scale: p.scale },
                ],
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  particle: {
    position: 'absolute',
    top: 0,
    borderRadius: 3,
  },
});
