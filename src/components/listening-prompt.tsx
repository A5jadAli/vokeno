import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { PaperPage, paperText } from '@/components/film';
import { ListenControls } from '@/components/lesson-audio-button';
import { TextButton } from '@/components/lesson-ui';
import { Line } from '@/components/line';
import type { LessonAudio } from '@/features/audio/use-lesson-audio';
import { space } from '@/constants/theme';

/** Reading support keeps a dictation accessible without recording it as unaided listening. */
export function ListeningPrompt({
  text,
  speech,
  complete,
  onHelp,
}: {
  text: string;
  speech: LessonAudio;
  complete: boolean;
  onHelp: () => void;
}) {
  const [revealed, setRevealed] = useState(false);
  return (
    <View style={styles.stack}>
      <View style={styles.row}>
        <ListenControls speech={speech} text={text} />
        {!complete && !revealed ? (
          <TextButton
            expanded={false}
            onPress={() => {
              speech.stop();
              setRevealed(true);
              onHelp();
            }}
            title="Read instead"
          />
        ) : null}
      </View>
      {complete || revealed ? (
        <PaperPage>
          <Line style={paperText.body}>{text}</Line>
        </PaperPage>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: space(3) },
  row: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
});
