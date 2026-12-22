import { type Href, useRouter } from 'expo-router';

import { Group, GroupRow } from '@/components/film';
import { Page, PageSection } from '@/components/page';
import { useCoachingStore } from '@/features/coaching/store';
import { examMockUnitIds, getCurriculumUnits } from '@/features/curriculum/catalog';
import { contentLevel, levelRange } from '@/features/foundations/level-status';
import type { LessonLevel } from '@/features/foundations/types';
import { levelNames } from '@/features/journey/course';
import { useSelectedLanguage } from '@/features/language/selection';
import { isLevelOpen } from '@/features/launch/open';

/** Every conversation in the language, by level (S21). Practice shows one and links here. */
export default function ConversationsScreen() {
  const router = useRouter();
  const [track] = useSelectedLanguage();
  const practised = useCoachingStore((state) => state.completedUnitIds);
  const units = getCurriculumUnits(track).filter(
    (unit) => !examMockUnitIds.includes(unit.id) && isLevelOpen(track, unit.level),
  );
  // A warm-up first (talks below the course's range), then each level in the range.
  const groups = [
    { key: 'warm-up', title: `Before ${levelRange[track][0]}` },
    ...levelRange[track].map((level) => ({ key: level, title: `${level} · ${levelNames[level]}` })),
  ]
    .map((group) => ({
      ...group,
      units: units.filter((unit) =>
        group.key === 'warm-up'
          ? contentLevel(track, unit.level) === 'Warm-up'
          : unit.level === (group.key as LessonLevel),
      ),
    }))
    .filter((group) => group.units.length);
  return (
    <Page lead="Short live talks with the coach." title="Conversations">
      {groups.map((group) => (
        <PageSection key={group.key} title={group.title}>
          <Group>
            {group.units.map((unit) => {
              const done = practised.includes(unit.id);
              return (
                <GroupRow
                  icon={done ? 'check' : 'microphone'}
                  key={unit.id}
                  meta={done ? 'Practised' : unit.context}
                  onPress={() =>
                    router.push(`/conversation?track=${track}&unit=${unit.id}` as Href)
                  }
                  title={unit.title}
                />
              );
            })}
          </Group>
        </PageSection>
      ))}
    </Page>
  );
}
