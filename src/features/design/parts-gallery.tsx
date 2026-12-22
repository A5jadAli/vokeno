import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  Field,
  Group,
  GroupRow,
  LevelPill,
  Notice,
  Option,
  type OptionState,
  PrimaryButton,
  ResultSheet,
  RoundButton,
  Row,
  Scrubber,
  SecondaryButton,
  Segmented,
  Sheet,
  SheetSurface,
  StatusChip,
  Switch,
  TextButton,
  Thumb,
  Tile,
  WeekStrip,
  WrongNote,
} from '@/components/film';
import { FontSize, LineHeight, OnStage, Paper, Radius, space, VokaFonts } from '@/constants/theme';

// Development only (inside the gallery): every Film part (§5) in every state, on the stage, each
// with a testID that scripts/design-parts.mjs measures against the same part in a mock. The
// still is the spec's placeholder (docs/design/foundation-2.0/img); the text is "Sample text".

const still = require('../../../docs/design/foundation-2.0/img/ana.jpg');
const sample = 'Sample text';
const nothing = () => {};

export function PartsSection() {
  const [segment, setSegment] = useState<'one' | 'two' | 'three'>('one');
  const [on, setOn] = useState(true);
  // The two lone switches start on and off, and toggle, so a tap can prove their 48 targets.
  const [aloneOn, setAloneOn] = useState(true);
  const [aloneOff, setAloneOff] = useState(false);
  // Live demos for the sheets and results (M4); the static ones above them are what is measured.
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [pick, setPick] = useState<OptionState>('idle');
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.sectionTitle}>
        Parts
      </Text>

      <Part name="Primary button: default, with icon, disabled, busy">
        <PrimaryButton onPress={nothing} testID="part-primary" title={sample} />
        <PrimaryButton icon="play" onPress={nothing} testID="part-primary-icon" title={sample} />
        <PrimaryButton disabled onPress={nothing} testID="part-primary-disabled" title={sample} />
        <PrimaryButton busy onPress={nothing} testID="part-primary-busy" title={sample} />
      </Part>
      <Part name="Secondary button: default, disabled">
        <SecondaryButton onPress={nothing} testID="part-secondary" title={sample} />
        <SecondaryButton
          disabled
          onPress={nothing}
          testID="part-secondary-disabled"
          title={sample}
        />
      </Part>
      <Part name="Text button: default, disabled">
        <TextButton onPress={nothing} testID="part-text" title={sample} />
        <TextButton disabled onPress={nothing} testID="part-text-disabled" title={sample} />
      </Part>
      <Part name="Round button: raised, paper, 56 paper, disabled">
        <View style={styles.inline}>
          <RoundButton icon="speaker-high" label={sample} onPress={nothing} testID="part-round" />
          <RoundButton
            fill
            icon="play"
            label={sample}
            onPress={nothing}
            paper
            testID="part-round-paper"
          />
          <RoundButton
            fill
            icon="pause"
            label={sample}
            large
            onPress={nothing}
            paper
            testID="part-round-large"
          />
          <RoundButton
            disabled
            icon="speaker-high"
            label={sample}
            onPress={nothing}
            testID="part-round-disabled"
          />
        </View>
      </Part>
      <Part name="Notice">
        <Notice testID="part-notice">{sample}</Notice>
      </Part>
      <Part name="Status chip, level pill">
        <View style={styles.inline}>
          <StatusChip label="Behind" testID="part-status" />
          <LevelPill label="A1" testID="part-level" track="ES" />
        </View>
      </Part>
      <Part name="Row: icon tile, still, face, wide still">
        <Row
          leading={<Thumb icon="play" kind="icon" />}
          meta={sample}
          onPress={nothing}
          testID="part-row"
          title={sample}
        />
        <Row
          leading={<Thumb kind="still" source={still} />}
          onPress={nothing}
          testID="part-row-still"
          title={sample}
        />
        <Row
          leading={<Thumb kind="face" source={still} />}
          meta={sample}
          onPress={nothing}
          testID="part-row-face"
          title={sample}
        />
        <Row
          leading={<Thumb kind="wide" source={still} />}
          meta={sample}
          onPress={nothing}
          testID="part-row-wide"
          title={sample}
        />
      </Part>
      <Part name="Group: pressable rows, meta, a switch">
        <Group testID="part-group">
          <GroupRow icon="speaker-high" onPress={nothing} testID="part-group-row" title={sample} />
          <GroupRow icon="subtitles" meta={sample} testID="part-group-meta" title={sample} />
          <GroupRow onSwitch={setOn} switchValue={on} testID="part-group-switch" title={sample} />
        </Group>
      </Part>
      <Part name="Option: idle, selected, right, wrong (closed)">
        <Option label={sample} onPress={nothing} testID="part-option" track="ES" />
        <Option
          label={sample}
          onPress={nothing}
          state="selected"
          testID="part-option-selected"
          track="ES"
        />
        <Option
          label={sample}
          onPress={nothing}
          state="right"
          testID="part-option-right"
          track="ES"
        />
        <Option
          disabled
          label={sample}
          onPress={nothing}
          state="wrong"
          testID="part-option-wrong"
          track="ES"
        />
      </Part>
      <Part name="Tile: default, used">
        <View style={styles.inline}>
          <Tile label={sample} onPress={nothing} testID="part-tile" />
          <Tile label={sample} onPress={nothing} testID="part-tile-used" used />
        </View>
      </Part>
      <Part name="Field: default (focus it), disabled, on paper">
        <Field label={sample} placeholder={sample} testID="part-field" track="ES" />
        <Field
          disabled
          label={sample}
          placeholder={sample}
          testID="part-field-disabled"
          track="ES"
        />
        <View style={styles.paperPanel}>
          <Field label={sample} onPaper placeholder={sample} testID="part-field-paper" track="ES" />
        </View>
      </Part>
      <Part name="Segmented">
        <Segmented
          onChange={setSegment}
          options={[
            { value: 'one', label: `${sample} 1` },
            { value: 'two', label: `${sample} 2` },
            { value: 'three', label: `${sample} 3` },
          ]}
          testID="part-seg"
          value={segment}
        />
      </Part>
      <Part name="Switch: on, off">
        <View style={styles.inline}>
          <Switch
            label={sample}
            onValueChange={setAloneOn}
            testID="part-switch-on"
            value={aloneOn}
          />
          <Switch
            label={sample}
            onValueChange={setAloneOff}
            testID="part-switch-off"
            value={aloneOff}
          />
        </View>
      </Part>
      <Part name="Scrubber at 40%">
        <View style={styles.inline}>
          <Scrubber label={sample} testID="part-scrubber" track="ES" value={0.4} />
        </View>
      </Part>
      <Part name="Week strip: before you started, practised, rest, missed, practised, today, coming up">
        <WeekStrip
          days={[
            { day: '2026-11-02', label: 'M', state: 'before' },
            { day: '2026-11-03', label: 'T', state: 'done' },
            { day: '2026-11-04', label: 'W', state: 'rest' },
            { day: '2026-11-05', label: 'T', state: 'missed' },
            { day: '2026-11-06', label: 'F', state: 'done' },
            { day: '2026-11-07', label: 'S', state: 'today' },
            { day: '2026-11-08', label: 'S', state: 'future' },
          ]}
          testID="part-week"
        />
      </Part>

      <Part name="Sheet (still, as measured) and its scrim colour">
        <SheetSurface testID="part-sheet">
          <Text style={styles.sheetTitle}>{sample}</Text>
          <Text style={styles.sheetBody}>{sample}</Text>
        </SheetSurface>
        <View style={styles.scrimSample} testID="part-scrim" />
      </Part>
      <Part name="Result sheet: right, wrong, Almost">
        {(['right', 'wrong', 'near'] as const).map((tone) => (
          <ResultSheet
            key={tone}
            message={sample}
            testID={`part-result-${tone}`}
            title={sample}
            tone={tone}
          >
            <PrimaryButton onPress={nothing} title={sample} />
          </ResultSheet>
        ))}
      </Part>
      <Part name="Wrong note">
        <WrongNote testID="part-wrong-note">{sample}</WrongNote>
      </Part>
      <Part name="Motion: open the sheet, show a result, pick wrong">
        <SecondaryButton
          onPress={() => setSheetOpen(true)}
          testID="demo-open-sheet"
          title={`${sample}: sheet`}
        />
        <SecondaryButton
          onPress={() => setShowResult((shown) => !shown)}
          testID="demo-result"
          title={`${sample}: result`}
        />
        <Option
          label={sample}
          onPress={() => setPick((state) => (state === 'wrong' ? 'idle' : 'wrong'))}
          state={pick}
          testID="demo-option"
          track="ES"
        />
        <View style={styles.resultSlot}>
          {showResult ? (
            <ResultSheet message={sample} title={sample} tone="right">
              <PrimaryButton onPress={() => setShowResult(false)} title={sample} />
            </ResultSheet>
          ) : null}
        </View>
        <Sheet
          closeLabel={sample}
          onClose={() => setSheetOpen(false)}
          testID="demo-sheet"
          visible={sheetOpen}
        >
          {(close) => (
            <>
              <Text style={styles.sheetTitle}>{sample}</Text>
              <Text style={styles.sheetBody}>{sample}</Text>
              <PrimaryButton onPress={close} title={sample} />
            </>
          )}
        </Sheet>
      </Part>
    </View>
  );
}

function Part({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <View style={styles.part}>
      <Text style={styles.partName}>{name}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: space(6) },
  sectionTitle: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
  },
  part: { gap: space(3) },
  partName: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  inline: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: space(3) },
  sheetTitle: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
  },
  sheetBody: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  scrimSample: { backgroundColor: OnStage.scrim, borderRadius: Radius.md, height: space(12) },
  // Room for the live result sheet, so it rises within the gallery rather than over it.
  resultSlot: { justifyContent: 'flex-end', minHeight: space(56), overflow: 'hidden' },
  paperPanel: { backgroundColor: Paper.face, borderRadius: Radius.xs, padding: space(4) },
});
