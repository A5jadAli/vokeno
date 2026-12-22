import { type Href, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ActionBar, lessonText, PrimaryButton, TextButton } from '@/components/lesson-ui';
import { Grade, Palette, Radius, space } from '@/constants/theme';
import { useHabits } from '@/features/habits/use-habits';
import type { LanguageTrack } from '@/features/language/config';

/**
 * The end of every activity: where today's session stands, and one main action. That is the
 * next item in the session, or "Done for today" with one named optional extra. Activities can
 * add their own secondary action, such as returning to the library they were opened from.
 */
export function SessionFooter({
  track,
  secondary,
}: {
  track: LanguageTrack;
  secondary?: { title: string; onPress: () => void };
}) {
  const router = useRouter();
  const { plan } = useHabits(track);
  const next = plan.steps.find((step) => !step.done);
  const open = (href: string) => router.replace(href as Href);
  return (
    <ActionBar>
      <View
        accessibilityLabel={`Today's session: ${plan.doneCount} of ${plan.steps.length} done`}
        accessible
        style={styles.status}
      >
        {plan.steps.map((step) => (
          <View
            key={step.key}
            style={[styles.dot, step.done && { backgroundColor: Grade[track].grade }]}
          />
        ))}
        <Text style={lessonText.small}>
          {next
            ? `Today’s session: ${plan.doneCount} of ${plan.steps.length} done`
            : 'Today’s session is done'}
        </Text>
      </View>
      {next ? (
        <>
          <PrimaryButton onPress={() => open(next.href)} title={`Next: ${next.title}`} />
          <TextButton
            onPress={secondary?.onPress ?? (() => open('/'))}
            title={secondary?.title ?? 'Finish for now'}
          />
        </>
      ) : (
        <>
          <PrimaryButton onPress={() => open('/')} title="Done for today" />
          {plan.bonus ? (
            <TextButton
              onPress={() => open(plan.bonus!.href)}
              title={`One more: ${plan.bonus.title}`}
            />
          ) : secondary ? (
            <TextButton onPress={secondary.onPress} title={secondary.title} />
          ) : null}
        </>
      )}
    </ActionBar>
  );
}

const styles = StyleSheet.create({
  status: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(1.5),
    justifyContent: 'center',
    paddingBottom: space(2),
  },
  dot: {
    backgroundColor: Palette.raised,
    borderRadius: Radius.pill,
    height: space(2),
    width: space(2),
  },
});
