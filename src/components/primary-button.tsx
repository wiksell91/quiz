import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { colors, fonts } from '@/theme';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

// Den rosa huvudknappen. Tonas ner när den är avstängd och snurrar när något laddar.
export function PrimaryButton({ title, onPress, loading = false, disabled = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}>
      {loading ? (
        <ActivityIndicator color={colors.text} />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.pink,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  disabled: { opacity: 0.4 },
  text: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.text },
});
