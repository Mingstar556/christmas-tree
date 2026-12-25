import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  ChristmasTree,
  GiftBody,
  GiftLid,
  IconReplay,
  IconSound,
  SantaSleigh,
} from './artwork';
import {
  cancelSpeech,
  isMuted,
  playMerryChristmasSfx,
  playOpenChime,
  playSantaHoHoHo,
  setMuted,
  startJingleBells,
  stopJingleBells,
} from './audio';

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);

const SNOW = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${((i * 19 + 7) % 94) + 3}%`,
  size: i % 4 === 0 ? 5 : i % 2 === 0 ? 3.5 : 2.5,
  duration: `${8 + (i % 6) * 1.6}s`,
  delay: `-${(i * 1.1).toFixed(1)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 8)}px`,
}));

export default function App() {
  const { width, height } = useWindowDimensions();
  const [phase, setPhase] = useState('idle'); // 'idle' | 'opening' | 'open'
  const [muted, setMutedState] = useState(isMuted());
  const timersRef = useRef([]);

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Responsive dimensions for phone and desktop
  const isCompact = height < 720 || width < 380;
  const scale = isCompact ? 0.88 : Math.min(1.08, Math.max(0.92, width / 430));
  const boxBodyW = Math.round(192 * scale);
  const boxBodyH = Math.round(148 * scale);
  const boxLidW = Math.round(216 * scale);
  const boxLidH = Math.round(74 * scale);
  const treeW = Math.round(264 * scale);
  const treeH = Math.round(310 * scale);
  const santaW = Math.round(176 * scale);
  const santaH = Math.round(69 * scale);
  const lidOverlap = Math.round(24 * scale);
  const boxTotalH = boxLidH - lidOverlap + boxBodyH;
  const boxCenterOffset = Math.round(height / 2 - boxTotalH / 2);
  const rimOffsetInAnchor = boxLidH - lidOverlap + 14;
  const treeClipHeight = treeH + 24;
  const treeTopIdle = boxCenterOffset + rimOffsetInAnchor - treeH;
  const skyBlockH = santaH + (isCompact ? 56 : 70);
  const skyTopIdle = treeTopIdle - skyBlockH - (isCompact ? 10 : 18);
  const targetSkyTop = Math.max(48, Math.round((height - (skyBlockH + treeH + boxBodyH)) / 2));
  const panAmount = reducedMotion ? 0 : Math.max(0, targetSkyTop - skyTopIdle);

  // Animated values (transform + opacity only)
  const lidY = useRef(new Animated.Value(0)).current;
  const lidX = useRef(new Animated.Value(0)).current;
  const lidRot = useRef(new Animated.Value(0)).current;
  const lidOpacity = useRef(new Animated.Value(1)).current;
  const scenePan = useRef(new Animated.Value(0)).current;
  const treeY = useRef(new Animated.Value(treeH * 0.72)).current;
  const treeScale = useRef(new Animated.Value(0.92)).current;
  const treeOpacity = useRef(new Animated.Value(0)).current;
  const santaX = useRef(new Animated.Value(-width * 0.9)).current;
  const santaOpacity = useRef(new Animated.Value(0)).current;
  const phraseY = useRef(new Animated.Value(22)).current;
  const phraseScale = useRef(new Animated.Value(0.96)).current;
  const phraseOpacity = useRef(new Animated.Value(0)).current;
  const hintOpacity = useRef(new Animated.Value(1)).current;
  const snowHillOpacity = useRef(new Animated.Value(0.55)).current;

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
      stopJingleBells();
      cancelSpeech();
    };
  }, []);

  const queue = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const resetValues = () => {
    clearTimers();
    cancelSpeech();
    lidY.setValue(0);
    lidX.setValue(0);
    lidRot.setValue(0);
    lidOpacity.setValue(1);
    scenePan.setValue(0);
    treeY.setValue(reducedMotion ? 16 : treeH * 0.72);
    treeScale.setValue(0.92);
    treeOpacity.setValue(0);
    santaX.setValue(reducedMotion ? 0 : -Math.max(width * 0.85, 320));
    santaOpacity.setValue(0);
    phraseY.setValue(reducedMotion ? 0 : 22);
    phraseScale.setValue(0.96);
    phraseOpacity.setValue(0);
    hintOpacity.setValue(1);
    snowHillOpacity.setValue(0.55);
  };

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('opening');

    startJingleBells();
    playOpenChime();

    Animated.timing(hintOpacity, {
      toValue: 0,
      duration: 180,
      easing: EASE_OUT,
      useNativeDriver: false,
    }).start();

    // 1. Gift lid springs open
    Animated.parallel([
      Animated.timing(lidY, {
        toValue: reducedMotion ? -20 : -Math.round(132 * scale),
        duration: reducedMotion ? 260 : 540,
        easing: EASE_OUT,
        useNativeDriver: false,
      }),
      Animated.timing(lidX, {
        toValue: reducedMotion ? 0 : -Math.round(48 * scale),
        duration: 540,
        easing: EASE_OUT,
        useNativeDriver: false,
      }),
      Animated.timing(lidRot, {
        toValue: reducedMotion ? 0 : -26,
        duration: 540,
        easing: EASE_OUT,
        useNativeDriver: false,
      }),
      Animated.timing(lidOpacity, {
        toValue: 0,
        duration: 340,
        delay: 240,
        easing: EASE_OUT,
        useNativeDriver: false,
      }),
    ]).start();

    // 2. Single continuous camera motion up to the top of the box
    queue(() => {
      Animated.parallel([
        Animated.timing(scenePan, {
          toValue: panAmount,
          duration: reducedMotion ? 200 : 980,
          easing: EASE_IN_OUT,
          useNativeDriver: false,
        }),
        Animated.timing(snowHillOpacity, {
          toValue: 0.9,
          duration: 700,
          easing: EASE_OUT,
          useNativeDriver: false,
        }),
      ]).start();
    }, reducedMotion ? 80 : 260);

    // 3. Christmas tree pops out from inside the box + Santa laugh
    queue(() => {
      playSantaHoHoHo();
      Animated.parallel([
        Animated.spring(treeY, {
          toValue: 0,
          speed: reducedMotion ? 20 : 7,
          bounciness: reducedMotion ? 0 : 7,
          useNativeDriver: false,
        }),
        Animated.spring(treeScale, {
          toValue: 1,
          speed: reducedMotion ? 20 : 8,
          bounciness: reducedMotion ? 0 : 6,
          useNativeDriver: false,
        }),
        Animated.timing(treeOpacity, {
          toValue: 1,
          duration: 360,
          easing: EASE_OUT,
          useNativeDriver: false,
        }),
      ]).start();
    }, reducedMotion ? 180 : 520);

    // 4. Santa sleigh flows in across the night sky
    queue(() => {
      Animated.parallel([
        Animated.timing(santaOpacity, {
          toValue: 1,
          duration: 320,
          easing: EASE_OUT,
          useNativeDriver: false,
        }),
        Animated.timing(santaX, {
          toValue: 0,
          duration: reducedMotion ? 240 : 1200,
          easing: EASE_OUT,
          useNativeDriver: false,
        }),
      ]).start();
    }, reducedMotion ? 320 : 1040);

    // 5. "Merry Christmas" flows in + voice SFX
    queue(() => {
      playMerryChristmasSfx();
      Animated.parallel([
        Animated.timing(phraseOpacity, {
          toValue: 1,
          duration: 460,
          easing: EASE_OUT,
          useNativeDriver: false,
        }),
        Animated.timing(phraseY, {
          toValue: 0,
          duration: 540,
          easing: EASE_OUT,
          useNativeDriver: false,
        }),
        Animated.timing(phraseScale, {
          toValue: 1,
          duration: 540,
          easing: EASE_OUT,
          useNativeDriver: false,
        }),
      ]).start(() => setPhase('open'));
    }, reducedMotion ? 440 : 1240);
  };

  const handleReplay = () => {
    resetValues();
    setPhase('idle');
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
    if (!next && phase !== 'idle') {
      startJingleBells();
    }
  };

  const lidRotateStr = lidRot.interpolate({
    inputRange: [-40, 0],
    outputRange: ['-40deg', '0deg'],
  });

  return (
    <View style={styles.root}>
      {/* Background falling snow */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {SNOW.map((flake) => (
          <div
            key={flake.id}
            className="snow-dot"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--drift': flake.drift,
            }}
          />
        ))}
      </View>

      {/* Fixed subtle stars */}
      <View style={styles.starsLayer} pointerEvents="none">
        {[
          { left: '12%', top: '12%', s: 3 },
          { left: '28%', top: '8%', s: 2 },
          { left: '44%', top: '15%', s: 2.5 },
          { left: '68%', top: '10%', s: 3 },
          { left: '84%', top: '18%', s: 2 },
          { left: '18%', top: '28%', s: 2 },
          { left: '78%', top: '31%', s: 2.5 },
          { left: '90%', top: '9%', s: 2 },
        ].map((st, idx) => (
          <View
            key={idx}
            style={[
              styles.starDot,
              {
                left: st.left,
                top: st.top,
                width: st.s,
                height: st.s,
                borderRadius: st.s,
                opacity: idx % 2 === 0 ? 0.65 : 0.35,
              },
            ]}
          />
        ))}
      </View>

      {/* Single continuous scene stage */}
      <Animated.View
        style={[
          styles.stage,
          { transform: [{ translateY: scenePan }] },
        ]}
      >
        {/* Soft snow ground anchored under the gift box */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.snowGround,
            {
              top: boxCenterOffset + boxTotalH - 22,
              opacity: snowHillOpacity,
            },
          ]}
        />

        {/* Santa & Greeting positioned above the tree canopy */}
        <View
          pointerEvents="none"
          style={[
            styles.skyMessage,
            {
              top: skyTopIdle,
            },
          ]}
        >
          <Animated.View
            style={{
              opacity: santaOpacity,
              transform: [{ translateX: santaX }],
              marginBottom: isCompact ? 4 : 8,
            }}
          >
            <SantaSleigh width={santaW} height={santaH} />
          </Animated.View>

          <Animated.View
            style={{
              opacity: phraseOpacity,
              transform: [{ translateY: phraseY }, { scale: phraseScale }],
            }}
          >
            <Text
              accessibilityRole="header"
              style={[
                styles.headline,
                { fontSize: isCompact ? 36 : Math.min(54, Math.max(40, width * 0.105)) },
              ]}
            >
              Merry Christmas
            </Text>
          </Animated.View>
        </View>

        {/* Gift box + emerging tree anchor */}
        <View
          style={[
            styles.boxAnchor,
            {
              top: boxCenterOffset,
              width: Math.max(treeW, boxLidW) + 24,
            },
          ]}
        >
          {/* Tree masked cleanly at the box opening rim */}
          <View
            pointerEvents="none"
            style={[
              styles.treeMask,
              {
                top: rimOffsetInAnchor - treeClipHeight,
                width: treeW,
                height: treeClipHeight,
              },
            ]}
          >
            <Animated.View
              style={{
                opacity: treeOpacity,
                transform: [{ translateY: treeY }, { scale: treeScale }],
              }}
            >
              <ChristmasTree width={treeW} height={treeH} />
            </Animated.View>
          </View>

          {/* Interactive gift hit area */}
          <Pressable
            onPress={handleOpen}
            disabled={phase !== 'idle'}
            accessibilityRole="button"
            accessibilityLabel={phase === 'idle' ? 'Open Christmas gift box' : 'Christmas gift opened'}
            style={styles.giftPressable}
          >
            <div className={phase === 'idle' ? 'gift-hit' : undefined} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Animated.View
                style={{
                  zIndex: 4,
                  marginBottom: -lidOverlap,
                  opacity: lidOpacity,
                  transform: [
                    { translateY: lidY },
                    { translateX: lidX },
                    { rotate: lidRotateStr },
                  ],
                }}
              >
                <GiftLid width={boxLidW} height={boxLidH} />
              </Animated.View>

              <View style={{ zIndex: 3 }}>
                <GiftBody width={boxBodyW} height={boxBodyH} />
              </View>
            </div>
          </Pressable>

          {/* Quiet prompt below box before tap */}
          <Animated.View
            pointerEvents="none"
            style={[styles.hintWrap, { opacity: hintOpacity }]}
          >
            <div className="hint-pulse">
              <Text style={styles.hintText}>Tap the gift</Text>
            </div>
          </Animated.View>
        </View>
      </Animated.View>

      {/* Fixed minimal controls (top-right, safe-area friendly) */}
      <View style={styles.controls}>
        {phase === 'open' && (
          <Pressable
            onPress={handleReplay}
            accessibilityRole="button"
            accessibilityLabel="Replay gift animation"
            style={styles.ctrlBtn}
          >
            <div className="ctrl-btn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <IconReplay size={18} />
            </div>
          </Pressable>
        )}
        <Pressable
          onPress={toggleMute}
          accessibilityRole="button"
          accessibilityLabel={muted ? 'Unmute Christmas music' : 'Mute Christmas music'}
          style={styles.ctrlBtn}
        >
          <div className="ctrl-btn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IconSound muted={muted} size={20} />
          </div>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    height: '100%',
    minHeight: '100dvh',
    backgroundColor: '#0B1F1A',
    overflow: 'hidden',
    position: 'relative',
  },
  starsLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  starDot: {
    position: 'absolute',
    backgroundColor: '#F7F3EA',
  },
  stage: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
  },
  snowGround: {
    position: 'absolute',
    width: '160%',
    height: 520,
    borderTopLeftRadius: '50%',
    borderTopRightRadius: '50%',
    backgroundColor: '#13332A',
  },
  skyMessage: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
    zIndex: 5,
  },
  headline: {
    color: '#F7F3EA',
    fontFamily: "'Fraunces', Georgia, serif",
    fontWeight: '700',
    letterSpacing: -0.8,
    textAlign: 'center',
    lineHeight: 54,
  },
  boxAnchor: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 3,
  },
  treeMask: {
    position: 'absolute',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 2,
  },
  giftPressable: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 4,
    cursor: 'pointer',
  },
  hintWrap: {
    marginTop: 22,
  },
  hintText: {
    color: '#E6B85C',
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.2,
    textAlign: 'center',
  },
  controls: {
    position: 'fixed',
    top: 'max(16px, env(safe-area-inset-top))',
    right: 'max(16px, env(safe-area-inset-right))',
    flexDirection: 'row',
    gap: 10,
    zIndex: 20,
  },
  ctrlBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#13332A',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
});
