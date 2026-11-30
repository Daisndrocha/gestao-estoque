import { StyleSheet } from 'react-native';
import { THEME } from '../../global/theme';

export const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing.md,
  },
  label: {
    fontSize: THEME.fontSize.sm,
    fontWeight: '600',
    color: THEME.colors.text,
    marginBottom: THEME.spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.md,
    paddingHorizontal: THEME.spacing.sm,
  },
  inputError: {
    borderColor: THEME.colors.danger,
  },
  icon: {
    marginRight: THEME.spacing.xs,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: THEME.fontSize.md,
    color: THEME.colors.text,
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: THEME.colors.danger,
    fontWeight: '500',
  },
});