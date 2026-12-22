import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PressableFace, SecondaryButton, TextButton } from '@/components/film';
import { LanguageSwitch } from '@/components/language-switch';
import { lessonText } from '@/components/lesson-ui';
import { Page, PageSection } from '@/components/page';
import { OnStage, Palette, Radius, space, VokaFonts } from '@/constants/theme';
import { useCoachingStore } from '@/features/coaching/store';
import { useSelectedLanguage } from '@/features/language/selection';

/**
 * What the coach remembers between calls (S40): things the learner shared and the corrections
 * that keep coming up. The learner can remove any of it, or all of it, at any time.
 */
export default function CoachMemoryScreen() {
  const [track, setTrack] = useSelectedLanguage();
  const memory = useCoachingStore((state) => state.coachMemory[track]);
  const forgetFact = useCoachingStore((state) => state.forgetCoachFact);
  const forgetMistake = useCoachingStore((state) => state.forgetCoachMistake);
  const clearMemory = useCoachingStore((state) => state.clearCoachMemory);
  const [confirming, setConfirming] = useState(false);
  const facts = memory?.facts ?? [];
  const mistakes = memory?.mistakes ?? [];

  return (
    <Page
      lead="It stays on this phone and goes to the coach only during your calls."
      title="Coach memory"
    >
      <LanguageSwitch onChange={setTrack} track={track} />
      <PageSection title="Things you shared">
        {facts.length ? (
          facts.map((fact) => (
            <MemoryRow key={fact} onClear={() => forgetFact(track, fact)} title={fact} />
          ))
        ) : (
          <Text style={lessonText.lead}>Nothing yet. What you mention in a call appears here.</Text>
        )}
      </PageSection>

      <PageSection title="Corrections that come up again">
        {mistakes.length ? (
          mistakes.map((item) => (
            <MemoryRow
              key={item.better}
              meta={`You said “${item.said}”${item.count > 1 ? ` · ${item.count} times` : ''}`}
              onClear={() => forgetMistake(track, item.better)}
              title={item.better}
            />
          ))
        ) : (
          <Text style={lessonText.lead}>Nothing yet.</Text>
        )}
      </PageSection>

      {facts.length || mistakes.length ? (
        confirming ? (
          <View style={styles.confirm}>
            <Text style={lessonText.lead}>Clear everything your coach remembers?</Text>
            <View style={styles.pair}>
              <View style={styles.grow}>
                <SecondaryButton onPress={() => setConfirming(false)} title="Keep it" />
              </View>
              <View style={styles.grow}>
                <SecondaryButton
                  onPress={() => {
                    clearMemory(track);
                    setConfirming(false);
                  }}
                  title="Clear"
                />
              </View>
            </View>
          </View>
        ) : (
          <TextButton onPress={() => setConfirming(true)} title="Clear everything" />
        )
      ) : null}
    </Page>
  );
}

function MemoryRow({
  title,
  meta,
  onClear,
}: {
  title: string;
  meta?: string;
  onClear: () => void;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.grow}>
        <Text style={styles.title}>{title}</Text>
        {meta ? <Text style={lessonText.small}>{meta}</Text> : null}
      </View>
      <PressableFace
        accessibilityLabel={`Forget: ${title}`}
        onPress={onClear}
        radius={Radius.pill}
        style={styles.clear}
      >
        <Text style={styles.clearText}>Clear</Text>
      </PressableFace>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    flexDirection: 'row',
    gap: space(2),
    paddingStart: space(4),
    paddingVertical: space(2),
  },
  grow: { flex: 1 },
  title: { ...StyleSheet.flatten(lessonText.lead), color: OnStage.text },
  clear: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: space(12),
    paddingHorizontal: space(4),
  },
  clearText: {
    ...StyleSheet.flatten(lessonText.small),
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
  },
  confirm: { gap: space(3) },
  pair: { flexDirection: 'row', gap: space(2.5) },
});
