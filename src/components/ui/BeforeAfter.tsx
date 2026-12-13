import { useMemo, useRef, useState } from 'react';
import { PanResponder, Text, View, type AccessibilityActionEvent, type ViewProps } from 'react-native';

import { useIntroSweep } from '@/hooks/useIntroSweep';
import { colors } from '@/theme/tokens';

import { Icon } from './icons';
import { Picture } from './Picture';
import type { PictureSource } from './picture-types';

const INITIAL_POSITION = 50;
const KEYBOARD_STEP = 5;
/** Home et End vont jusqu'aux extrémités, la position étant bornée entre 0 et 100. */
const KEYBOARD_DELTAS: Record<string, number> = {
  ArrowLeft: -KEYBOARD_STEP,
  ArrowDown: -KEYBOARD_STEP,
  ArrowRight: KEYBOARD_STEP,
  ArrowUp: KEYBOARD_STEP,
  Home: -100,
  End: 100,
};
const FULL_SIZE = { width: '100%', height: '100%' } as const;

const clampPercent = (value: number) => Math.min(100, Math.max(0, value));

interface BeforeAfterProps {
  before: PictureSource;
  after: PictureSource;
  beforeAlt: string;
  afterAlt: string;
}

/** Comparateur avant/après : glisser, flèches du clavier ou lecteur d'écran. */
export function BeforeAfter({ before, after, beforeAlt, afterAlt }: BeforeAfterProps) {
  const [position, setPosition] = useState(INITIAL_POSITION);
  const [width, setWidth] = useState(0);
  const { elementRef, stop: stopIntro } = useIntroSweep(INITIAL_POSITION, setPosition);
  const stopIntroRef = useRef(stopIntro);
  const widthRef = useRef(0);
  const startRef = useRef(0);

  const move = (delta: number) => {
    stopIntro();
    setPosition((current) => clampPercent(current + delta));
  };

  const panResponder = useMemo(() => {
    const toPercent = (offset: number) => clampPercent((offset / Math.max(widthRef.current, 1)) * 100);
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, { dx, dy }) => Math.abs(dx) > Math.abs(dy),
      onPanResponderGrant: (event) => {
        stopIntroRef.current();
        startRef.current = event.nativeEvent.locationX;
        setPosition(toPercent(startRef.current));
      },
      onPanResponderMove: (_, { dx }) => setPosition(toPercent(startRef.current + dx)),
    });
  }, []);

  const handleAccessibilityAction = ({ nativeEvent }: AccessibilityActionEvent) =>
    move(nativeEvent.actionName === 'increment' ? KEYBOARD_STEP : -KEYBOARD_STEP);

  const handleKeyDown: ViewProps['onKeyDown'] = (event) => {
    const delta = KEYBOARD_DELTAS[event.nativeEvent.key];
    if (delta === undefined) return;
    event.preventDefault();
    move(delta);
  };

  return (
    <View
      ref={elementRef}
      {...panResponder.panHandlers}
      onKeyDown={handleKeyDown}
      accessible
      role="slider"
      tabIndex={0}
      aria-label={`Comparer avant et après. Avant : ${beforeAlt}. Après : ${afterAlt}.`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      aria-valuetext={`${Math.round(position)} % de la photo avant travaux`}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={handleAccessibilityAction}
      onLayout={({ nativeEvent }) => {
        widthRef.current = nativeEvent.layout.width;
        setWidth(nativeEvent.layout.width);
      }}
      className="aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-xl border border-line web:touch-pan-y"
    >
      <View pointerEvents="none" style={FULL_SIZE}>
        <Picture source={after} alt={afterAlt} />
        <View className="absolute bottom-0 left-0 top-0 overflow-hidden" style={{ width: `${position}%` }}>
          <View style={{ width: width || '200%', height: '100%' }}>
            <Picture source={before} alt={beforeAlt} />
          </View>
        </View>
        <View className="absolute bottom-0 top-0 w-0.5 bg-ink" style={{ left: `${position}%` }}>
          <View className="absolute -left-6 top-1/2 -mt-6 h-12 w-12 items-center justify-center rounded-full bg-primary">
            <Icon name="drag" color={colors.ink} />
          </View>
        </View>
        <ImageLabel className="left-4" text="Avant" />
        <ImageLabel className="right-4" text="Après" />
      </View>
    </View>
  );
}

function ImageLabel({ text, className }: { text: string; className: string }) {
  return (
    <View className={`absolute top-4 rounded-md bg-background/85 px-3 py-1.5 ${className}`}>
      <Text className="font-medium text-sm text-ink">{text}</Text>
    </View>
  );
}
