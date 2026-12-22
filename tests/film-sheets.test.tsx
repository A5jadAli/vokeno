import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render } from '@testing-library/react-native';
import { StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import * as Reanimated from 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import glyphs from '@/components/icon-glyphs.json';
import {
  Option,
  PrimaryButton,
  ResultSheet,
  type ResultTone,
  Sheet,
  SheetSurface,
  WrongNote,
} from '@/components/film';
import { IconSize, Motion, OnStage, Palette, Radius, space } from '@/constants/theme';

// The sheets and results of M4 (§5, §8): what the screen reader is told, how each closes, the
// faces per tone, and that reduce motion replaces the motion rather than skipping it.

const glyph = (name: keyof typeof glyphs.regular) => String.fromCodePoint(glyphs.regular[name]);
const hidden = { includeHiddenElements: true };

type Node = { parent: Node | null; props: Record<string, unknown> };
/** The first background colour on the node or above it: the face it is drawn on. */
const faceAbove = (node: Node | null): unknown => {
  for (let at = node; at; at = at.parent) {
    const face = StyleSheet.flatten(at.props.style as StyleProp<ViewStyle>)?.backgroundColor;
    if (face) return face;
  }
  return undefined;
};

type Tree = { props: Record<string, unknown>; children: (Tree | string)[] };
/** The first node in the tree whose props pass the test. */
const findNode = (node: Tree, test: (props: Record<string, unknown>) => boolean): Tree | null => {
  if (test(node.props)) return node;
  for (const child of node.children)
    if (typeof child !== 'string') {
      const found = findNode(child, test);
      if (found) return found;
    }
  return null;
};

const metrics = {
  frame: { x: 0, y: 0, width: 360, height: 760 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};
const inSafeArea = (element: React.ReactElement) => (
  <SafeAreaProvider initialMetrics={metrics}>{element}</SafeAreaProvider>
);

afterEach(() => {
  jest.restoreAllMocks();
});

describe('result sheet', () => {
  it.each<[ResultTone, string, string, keyof typeof glyphs.regular]>([
    ['right', Palette.right, Palette.right, 'check'],
    ['wrong', Palette.wrong, Palette.wrong, 'x'],
    // Field on surface is 4.4:1 at 18, so Almost's verdict is paper (§3).
    ['near', Palette.field, OnStage.text, 'approximate-equals'],
  ])(
    '%s: its badge, mark and verdict colour, the reason, then the button',
    async (tone, badge, verdict, mark) => {
      const screen = await render(
        <ResultSheet message="Tener expresses age." testID="sheet" title="Spot on" tone={tone}>
          <PrimaryButton onPress={() => {}} title="Continue" />
        </ResultSheet>,
      );
      expect(screen.getByTestId('sheet')).toHaveStyle({ backgroundColor: Palette.surface });
      const title = screen.getByRole('header', { name: 'Spot on' });
      expect(title).toHaveStyle({ color: verdict });
      const icon = screen.getByText(glyph(mark), hidden);
      expect(icon).toHaveStyle({ color: Palette.black, fontSize: IconSize.chip });
      expect(faceAbove(icon)).toBe(badge);
      expect(screen.getByText('Tener expresses age.')).toHaveStyle({ color: OnStage.text });
      expect(screen.getByRole('button', { name: 'Continue' })).toBeTruthy();
    },
  );

  it('is announced politely as it arrives', async () => {
    const screen = await render(
      <ResultSheet title="Not yet" tone="wrong">
        <Text>Next</Text>
      </ResultSheet>,
    );
    const live = screen.getByRole('header', { name: 'Not yet' }).parent?.parent;
    expect(live?.props.accessibilityLiveRegion).toBe('polite');
  });

  it('rises from its own height plus 24 as it fades in, or with reduce motion only fades', async () => {
    const values = { targetHeight: 300, currentHeight: 300 } as never;
    const motion = await render(
      <ResultSheet testID="sheet" title="Right" tone="right">
        <Text>Next</Text>
      </ResultSheet>,
    );
    const rise = motion.getByTestId('sheet').props.entering(values);
    expect(rise.initialValues).toEqual({
      opacity: 0,
      transform: [{ translateY: 300 + Motion.resultRise }],
    });

    jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(true);
    const reduced = await render(
      <ResultSheet testID="sheet" title="Right" tone="right">
        <Text>Next</Text>
      </ResultSheet>,
    );
    const fade = reduced.getByTestId('sheet').props.entering(values);
    expect(fade.initialValues).toEqual({ opacity: 0 });
    expect(reduced.getByTestId('sheet').props.exiting(values).initialValues).toEqual({
      opacity: 1,
    });
  });
});

describe('wrong note', () => {
  it('is the reason in wrong, with a ✗', async () => {
    const screen = await render(<WrongNote>Not quite. Pick another answer above.</WrongNote>);
    expect(screen.getByText('Not quite. Pick another answer above.')).toHaveStyle({
      color: Palette.wrong,
    });
    expect(screen.getByText(glyph('x'), hidden)).toHaveStyle({ color: Palette.wrong });
  });
});

describe('sheet', () => {
  it('has the surface face, the 24 top radius and the handle', async () => {
    const screen = await render(
      <SheetSurface testID="surface">
        <Text>Your languages</Text>
      </SheetSurface>,
    );
    expect(screen.getByTestId('surface')).toHaveStyle({
      backgroundColor: Palette.surface,
      borderTopLeftRadius: Radius.xl,
      borderTopRightRadius: Radius.xl,
      paddingTop: space(5),
    });
  });

  it('closes from the scrim, which the screen reader names, and from Back', async () => {
    const onClose = jest.fn();
    const screen = await render(
      inSafeArea(
        <Sheet closeLabel="Close languages" onClose={onClose} visible>
          <Text>Your languages</Text>
        </Sheet>,
      ),
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Close languages' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    // Back: the modal's onRequestClose.
    const modal = findNode(
      screen.container as unknown as Tree,
      (props) => typeof props.onRequestClose === 'function',
    );
    await fireEvent(modal as never, 'requestClose');
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('draws nothing while hidden', async () => {
    const screen = await render(
      inSafeArea(
        <Sheet closeLabel="Close" onClose={() => {}} visible={false}>
          <Text>Your languages</Text>
        </Sheet>,
      ),
    );
    expect(screen.queryByText('Your languages')).toBeNull();
  });
});

describe('wrong-pick shake', () => {
  const shakes = () => jest.spyOn(Reanimated, 'withSequence');

  it('shakes once when an option turns wrong, not when it first shows as wrong', async () => {
    const sequence = shakes();
    const screen = await render(
      <Option label="Soy" onPress={() => {}} state="selected" track="ES" />,
    );
    expect(sequence).not.toHaveBeenCalled();
    await screen.rerender(<Option label="Soy" onPress={() => {}} state="wrong" track="ES" />);
    expect(sequence).toHaveBeenCalledTimes(1);
    await screen.rerender(
      <Option label="Soy" disabled onPress={() => {}} state="wrong" track="ES" />,
    );
    expect(sequence).toHaveBeenCalledTimes(1);

    sequence.mockClear();
    await render(<Option label="Vivo" onPress={() => {}} state="wrong" track="ES" />);
    expect(sequence).not.toHaveBeenCalled();
  });

  it('does not move with reduce motion; the ✗ says it alone', async () => {
    jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(true);
    const sequence = shakes();
    const screen = await render(
      <Option label="Soy" onPress={() => {}} state="selected" track="ES" />,
    );
    await screen.rerender(<Option label="Soy" onPress={() => {}} state="wrong" track="ES" />);
    expect(sequence).not.toHaveBeenCalled();
    expect(screen.getByRole('radio', { name: 'Soy, not quite' })).toBeTruthy();
  });
});
