import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { colors, fonts } from '@/theme';

// Ett textfält i appens stil. Tar emot samma props som TextInput.
export function TextField(props: TextInputProps) {
  return (
    <TextInput style={styles.input} placeholderTextColor={colors.textMuted} {...props} />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 16,
  },
});
