import { Option } from '@/components/film';

/** One choice in a settings list: the Film option in paper, since settings have no language. */
export function RadioRow({
  label,
  description,
  value,
  selected,
  onPress,
}: {
  label: string;
  description?: string;
  value?: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Option
      label={label}
      meta={description ?? value}
      onPress={onPress}
      state={selected ? 'selected' : 'idle'}
    />
  );
}
