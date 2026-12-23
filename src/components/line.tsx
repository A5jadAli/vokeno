import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextProps,
  type TextStyle,
} from 'react-native';

import { FontSize, LineHeight, space, VokaFonts } from '@/constants/theme';
import { useReader } from '@/features/japanese/reader';
import { isJapanese, words, written } from '@/features/japanese/text';

type LineProps = Omit<TextProps, 'children' | 'style'> & {
  children: string;
  style?: StyleProp<TextStyle>;
};

/**
 * A line of the language being learned. Japanese is set word by word, with the reading over a
 * kanji word and romaji under a word the learner cannot read yet; everything else is plain text.
 */
export function Line({ children, ...props }: LineProps) {
  return isJapanese(children) ? (
    <JapaneseLine {...props}>{children}</JapaneseLine>
  ) : (
    <Text {...props}>{children}</Text>
  );
}

function JapaneseLine({ children, style, accessibilityLabel, ...props }: LineProps) {
  const reader = useReader();
  const flat = StyleSheet.flatten(style) ?? {};
  const small = { color: flat.color };
  const rows = children.split('\n').map((row) => words(row, reader));
  return (
    <View
      accessibilityLabel={accessibilityLabel ?? written(children)}
      accessibilityRole={props.accessibilityRole}
      accessible
      style={styles.rows}
      testID={props.testID}
    >
      {rows.map((row, index) => {
        const readings = row.some((word) => word.reading);
        return (
          <View key={index} style={[styles.row, flat.textAlign === 'center' && styles.centered]}>
            {row.map((word, at) => (
              <View
                key={at}
                style={flat.textAlign === 'center' ? styles.wordCentered : styles.word}
              >
                {readings ? <Text style={[styles.small, small]}>{word.reading ?? ' '}</Text> : null}
                <Text style={[flat, styles.text]}>{word.text}</Text>
                {word.romaji ? <Text style={[styles.small, small]}>{word.romaji}</Text> : null}
              </View>
            ))}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  rows: { flexShrink: 1, gap: space(1) },
  row: { columnGap: space(1.5), flexDirection: 'row', flexWrap: 'wrap', rowGap: space(1) },
  centered: { justifyContent: 'center' },
  word: { alignItems: 'flex-start' },
  wordCentered: { alignItems: 'center' },
  // The line's own box places the text; margins and flex belong to the row, not to each word.
  text: { flex: undefined, textAlign: 'center' },
  small: {
    fontFamily: VokaFonts.bodyMedium,
    fontSize: FontSize.caption,
    lineHeight: LineHeight.caption,
    opacity: 0.72,
  },
});
