import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, within } from '@testing-library/react-native';

import {
  Field,
  Group,
  GroupRow,
  LevelPill,
  Notice,
  Option,
  PrimaryButton,
  RoundButton,
  Row,
  Scrubber,
  SecondaryButton,
  Segmented,
  StatusChip,
  Switch,
  TextButton,
  Tile,
  WeekStrip,
} from '@/components/film';
import glyphs from '@/components/icon-glyphs.json';
import { Grade, IconSize, OnStage, Palette, Paper, Press, Stroke } from '@/constants/theme';

/** The scale on a part's wrapper, which carries the press (§5 Pressed). */
const scaleOf = (element: { parent: { props: Record<string, unknown> } | null }) =>
  (
    [element.parent?.props.style]
      .flat(3)
      .find((style) => style && typeof style === 'object' && 'transform' in style) as
      { transform: { scale: number }[] } | undefined
  )?.transform[0].scale;

// The Film parts (§5): what the screen reader is told, what a press does, and the faces and
// borders that carry each state (§5 Pressed, Disabled; §3 Selection).

describe('buttons', () => {
  it('the primary button is a paper button that presses, and an edge one that does not when disabled', async () => {
    const onPress = jest.fn();
    const screen = await render(<PrimaryButton onPress={onPress} title="Continue" />);
    const button = screen.getByRole('button', { name: 'Continue' });
    expect(button).toHaveStyle({ backgroundColor: Palette.paper });
    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);

    const off = jest.fn();
    const disabled = await render(<PrimaryButton disabled onPress={off} title="Check" />);
    const check = disabled.getByRole('button', { name: 'Check' });
    expect(check).toBeDisabled();
    expect(check).toHaveStyle({ backgroundColor: Palette.edge });
    expect(disabled.getByText('Check')).toHaveStyle({ color: Palette.faint });
    await fireEvent.press(check);
    expect(off).not.toHaveBeenCalled();
  });

  it('every button scales to 0.98 while pressed, the primary included', async () => {
    for (const element of [
      <PrimaryButton key="p" onPress={() => {}} title="Continue" />,
      <SecondaryButton key="s" onPress={() => {}} title="Not now" />,
    ]) {
      const screen = await render(element);
      const button = screen.getByRole('button');
      expect(scaleOf(button)).toBe(1);
      await fireEvent(button, 'pressIn');
      expect(scaleOf(button)).toBeCloseTo(Press.scale, 6);
      await fireEvent(button, 'pressOut');
      expect(scaleOf(button)).toBe(1);
    }
  });

  it('the primary button tells the screen reader when it is busy', async () => {
    const screen = await render(<PrimaryButton busy onPress={() => {}} title="Saving" />);
    expect(screen.getByRole('button', { name: 'Saving' })).toBeBusy();
  });

  it('the secondary button has the paper 32% border, and the edge border when disabled', async () => {
    const screen = await render(<SecondaryButton onPress={() => {}} title="Not now" />);
    expect(screen.getByRole('button', { name: 'Not now' })).toHaveStyle({
      borderColor: OnStage.secondaryBorder,
      borderWidth: Stroke.control,
    });
    const off = jest.fn();
    const disabled = await render(<SecondaryButton disabled onPress={off} title="Later" />);
    const later = disabled.getByRole('button', { name: 'Later' });
    expect(later).toBeDisabled();
    expect(later).toHaveStyle({ borderColor: Palette.edge });
    expect(disabled.getByText('Later')).toHaveStyle({ color: Palette.faint });
    await fireEvent.press(later);
    expect(off).not.toHaveBeenCalled();
  });

  it('the text button is dim, and faint when disabled', async () => {
    const screen = await render(<TextButton onPress={() => {}} title="Skip" />);
    expect(screen.getByText('Skip')).toHaveStyle({ color: OnStage.textSecondary });
    const off = jest.fn();
    const disabled = await render(<TextButton disabled onPress={off} title="Skip" />);
    expect(disabled.getByRole('button', { name: 'Skip' })).toBeDisabled();
    expect(disabled.getByText('Skip')).toHaveStyle({ color: Palette.faint });
    await fireEvent.press(disabled.getByRole('button', { name: 'Skip' }));
    expect(off).not.toHaveBeenCalled();
  });

  it('the round button speaks its label, is raised or paper, and keeps its face when disabled', async () => {
    const onPress = jest.fn();
    const screen = await render(
      <RoundButton icon="speaker-high" label="Hear it" onPress={onPress} />,
    );
    const hear = screen.getByRole('button', { name: 'Hear it' });
    expect(hear).toHaveStyle({ backgroundColor: Palette.raised });
    await fireEvent.press(hear);
    expect(onPress).toHaveBeenCalledTimes(1);

    const play = await render(
      <RoundButton fill icon="play" label="Play" large onPress={() => {}} paper />,
    );
    expect(play.getByRole('button', { name: 'Play' })).toHaveStyle({
      backgroundColor: Palette.paper,
    });

    const off = jest.fn();
    const disabled = await render(
      <RoundButton disabled icon="speaker-high" label="Hear it" onPress={off} />,
    );
    const muted = disabled.getByRole('button', { name: 'Hear it' });
    expect(muted).toBeDisabled();
    expect(muted).toHaveStyle({ backgroundColor: Palette.raised });
    await fireEvent.press(muted);
    expect(off).not.toHaveBeenCalled();
  });
});

describe('labels', () => {
  it('the notice centres its icon on the first line, however tall the line is', async () => {
    const screen = await render(<Notice>The voice did not play.</Notice>);
    const icon = screen.getByText(String.fromCodePoint(glyphs.regular.warning), {
      includeHiddenElements: true,
    });
    const iconBox = icon.parent!;
    // At the label size the line is 20, as tall as the icon: no margin.
    expect(iconBox).toHaveStyle({ marginTop: 0 });
    // At a larger text setting the first line is taller; the icon moves down by half the difference.
    await fireEvent(screen.getByText('The voice did not play.'), 'textLayout', {
      nativeEvent: { lines: [{ height: 40 }] },
    });
    expect(iconBox).toHaveStyle({ marginTop: (40 - IconSize.button) / 2 });
  });

  it('the notice is an alert', async () => {
    const screen = await render(<Notice>The voice did not play.</Notice>);
    // The warning icon is a font glyph hidden from the screen reader, so match the words only.
    expect(screen.getByRole('alert')).toHaveTextContent(/The voice did not play\.$/);
  });

  it('the status chip is raised with dim text; the level pill is in the grade', async () => {
    const screen = await render(
      <>
        <StatusChip label="Behind" />
        <LevelPill label="A1" track="DE" />
      </>,
    );
    expect(screen.getByText('Behind')).toHaveStyle({ color: OnStage.textSecondary });
    expect(screen.getByText('A1')).toHaveStyle({ color: Grade.DE.grade });
  });
});

describe('rows', () => {
  it('a row is one button, named by its title and meta', async () => {
    const onPress = jest.fn();
    const screen = await render(<Row meta="Unit 3" onPress={onPress} title="At the café" />);
    await fireEvent.press(screen.getByRole('button', { name: 'At the café, Unit 3' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('a group row with a switch is the switch, and the whole row toggles it', async () => {
    const onSwitch = jest.fn();
    const screen = await render(
      <Group>
        <GroupRow onSwitch={onSwitch} switchValue={false} title="Reminders" />
        <GroupRow onPress={() => {}} title="Reading" />
      </Group>,
    );
    const reminders = screen.getByRole('switch', { name: 'Reminders' });
    expect(reminders).not.toBeChecked();
    await fireEvent.press(reminders);
    expect(onSwitch).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: 'Reading' })).toBeTruthy();
  });
});

describe('choices', () => {
  it('an option is a radio: idle, then selected with the grade border and wash', async () => {
    const onPress = jest.fn();
    const idle = await render(<Option label="Tengo veinte años." onPress={onPress} track="ES" />);
    const radio = idle.getByRole('radio', { name: 'Tengo veinte años.' });
    expect(radio).not.toBeChecked();
    expect(radio.props.accessibilityHint).toBeUndefined();
    expect(radio).toHaveStyle({ borderColor: Palette.edge, borderWidth: Stroke.control });
    await fireEvent.press(radio);
    expect(onPress).toHaveBeenCalledTimes(1);

    const selected = await render(
      <Option label="Tengo veinte años." onPress={() => {}} state="selected" track="ES" />,
    );
    const chosen = selected.getByRole('radio', { name: 'Tengo veinte años.' });
    expect(chosen).toBeChecked();
    expect(chosen).toHaveStyle({ borderColor: Grade.ES.grade, backgroundColor: Grade.ES.wash });
  });

  it('right and wrong carry their colour and say the result in words', async () => {
    const right = await render(
      <Option label="Tengo veinte años." onPress={() => {}} state="right" track="ES" />,
    );
    // The result is in the label, not a hint: many TalkBack users turn hints off.
    const ok = right.getByRole('radio', { name: 'Tengo veinte años., correct answer' });
    expect(ok).toHaveStyle({ borderColor: Palette.right, backgroundColor: OnStage.rightWash });
    expect(ok).toBeChecked();
    expect(ok.props.accessibilityHint).toBeUndefined();

    const off = jest.fn();
    const wrong = await render(
      <Option disabled label="Soy veinte años." onPress={off} state="wrong" track="ES" />,
    );
    const no = wrong.getByRole('radio', { name: 'Soy veinte años., not quite' });
    expect(no).toHaveStyle({ borderColor: Palette.wrong, backgroundColor: OnStage.wrongWash });
    expect(no).toBeChecked();
    expect(no.props.accessibilityHint).toBeUndefined();
    // A wrong pick stays marked and closed, as today.
    expect(no).toBeDisabled();
    await fireEvent.press(no);
    expect(off).not.toHaveBeenCalled();
  });

  it('a used tile keeps its place but is gone for the screen reader and for presses', async () => {
    const onPress = jest.fn();
    const screen = await render(
      <>
        <Tile label="años." onPress={onPress} />
        <Tile label="Tengo" onPress={onPress} used />
      </>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'años.' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('button', { name: 'Tengo' })).toBeNull();
    expect(screen.queryByText('Tengo')).toBeNull();
    expect(screen.getByText('Tengo', { includeHiddenElements: true })).toBeTruthy();
  });

  it('the segmented control is a tablist; the chosen tab is paper and selected', async () => {
    const onChange = jest.fn();
    const screen = await render(
      <Segmented
        onChange={onChange}
        options={[
          { value: 'both', label: 'English' },
          { value: 'line', label: 'Meaning' },
          { value: 'off', label: 'Off' },
        ]}
        testID="subtitles"
        value="both"
      />,
    );
    // The tablist is not one accessible element (that would hide its tabs on Android), so it is
    // found by its testID rather than its role.
    expect(screen.getByTestId('subtitles').props.accessibilityRole).toBe('tablist');
    const chosen = screen.getByRole('tab', { name: 'English' });
    expect(chosen).toBeSelected();
    expect(chosen).toHaveStyle({ backgroundColor: Palette.paper });
    expect(screen.getByRole('tab', { name: 'Off' })).not.toBeSelected();
    await fireEvent.press(screen.getByRole('tab', { name: 'Off' }));
    expect(onChange).toHaveBeenCalledWith('off');
  });

  it('the switch is a switch with its state, and a press asks for the other state', async () => {
    const onValueChange = jest.fn();
    const screen = await render(<Switch label="Sounds" onValueChange={onValueChange} value />);
    const sounds = screen.getByRole('switch', { name: 'Sounds' });
    expect(sounds).toBeChecked();
    await fireEvent.press(sounds);
    expect(onValueChange).toHaveBeenCalledWith(false);
  });
});

describe('field', () => {
  it('a field is labelled, rings in the grade while focused, and is closed when disabled', async () => {
    const screen = await render(<Field label="Your German answer" track="DE" />);
    const field = screen.getByLabelText('Your German answer');
    expect(field).toHaveStyle({ borderColor: Palette.field, borderWidth: Stroke.control });
    await fireEvent(field, 'focus');
    expect(field).toHaveStyle({ borderColor: Grade.DE.grade, borderWidth: Stroke.ring });
    await fireEvent(field, 'blur');
    expect(field).toHaveStyle({ borderColor: Palette.field });

    const disabled = await render(<Field disabled label="Your answer" track="DE" />);
    const closed = disabled.getByLabelText('Your answer');
    expect(closed.props.editable).toBe(false);
    expect(closed).toBeDisabled();
    expect(closed).toHaveStyle({ borderColor: Palette.edge, color: Palette.faint });
  });

  it('on paper, the field is white and focuses in gradeDeep', async () => {
    const screen = await render(<Field label="Your answer" onPaper track="ES" />);
    const field = screen.getByLabelText('Your answer');
    expect(field).toHaveStyle({ backgroundColor: Paper.fieldFace });
    await fireEvent(field, 'focus');
    expect(field).toHaveStyle({ borderColor: Grade.ES.gradeDeep });
  });
});

describe('progress', () => {
  it('the scrubber is a progress bar with its value', async () => {
    const screen = await render(<Scrubber label="Lesson progress" track="ES" value={0.4} />);
    const bar = screen.getByRole('progressbar', { name: 'Lesson progress' });
    expect(bar.props.accessibilityValue).toEqual({ min: 0, max: 100, now: 40 });
  });

  it('the week strip draws each of the six states its own way (§5)', async () => {
    const screen = await render(
      <WeekStrip
        days={[
          { day: '2026-11-02', label: 'M', state: 'before' },
          { day: '2026-11-03', label: 'T', state: 'done' },
          { day: '2026-11-04', label: 'W', state: 'rest' },
          { day: '2026-11-05', label: 'T', state: 'missed' },
          { day: '2026-11-06', label: 'F', state: 'future' },
          { day: '2026-11-07', label: 'S', state: 'today' },
        ]}
        testID="week"
      />,
    );
    const glyph = (name: keyof typeof glyphs.regular) => String.fromCodePoint(glyphs.regular[name]);
    const hidden = { includeHiddenElements: true };
    const circle = (state: string) => screen.getByTestId(`week-${state}`, hidden);
    // Practised: paper with a black filled flame.
    expect(circle('done')).toHaveStyle({ backgroundColor: Palette.paper });
    // The filled flame (2.0.8): the two weights share the code point, so the font tells them apart.
    expect(within(circle('done')).getByText(glyph('flame'), hidden)).toHaveStyle({
      color: Palette.black,
      fontFamily: 'Phosphor-Fill',
    });
    // A rest day keeps the streak: raised, with a moon in dim.
    expect(circle('rest')).toHaveStyle({ backgroundColor: Palette.raised });
    expect(within(circle('rest')).getByText(glyph('moon'), hidden)).toHaveStyle({
      color: OnStage.textSecondary,
      fontSize: IconSize.chip,
    });
    // Missed: no face, an edge outline.
    expect(circle('missed')).toHaveStyle({
      backgroundColor: 'transparent',
      borderColor: Palette.edge,
      borderWidth: Stroke.control,
    });
    // Today, not yet practised: no face (the ring is drawn outside the circle), a paper initial.
    expect(circle('today')).toHaveStyle({ backgroundColor: 'transparent' });
    expect(screen.getByText('S', hidden)).toHaveStyle({ color: OnStage.text });
    // One letter a day, under its circle.
    expect(screen.getAllByText('T', hidden)).toHaveLength(2);
    expect(within(circle('missed')).queryByText('T', hidden)).toBeNull();
    // Coming up and before you started: raised.
    for (const state of ['future', 'before'])
      expect(circle(state)).toHaveStyle({ backgroundColor: Palette.raised });
  });

  it('the week strip names each day and its state', async () => {
    const screen = await render(
      <WeekStrip
        days={[
          { day: '2026-11-02', label: 'M', state: 'done' },
          { day: '2026-11-03', label: 'T', state: 'today' },
          { day: '2026-11-04', label: 'W', state: 'future' },
        ]}
      />,
    );
    expect(screen.getByLabelText('2026-11-02: practised')).toBeTruthy();
    expect(screen.getByLabelText('2026-11-03: today, not yet practised')).toBeTruthy();
    expect(screen.getByLabelText('2026-11-04: coming up')).toBeTruthy();
  });
});
