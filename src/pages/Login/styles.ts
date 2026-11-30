import { StyleSheet } from 'react-native';
import { THEME } from '../../global/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    justifyContent: 'center',
    padding: THEME.spacing.lg,
  },
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radius.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  title: {
    fontSize: THEME.fontSize.xl,
    fontWeight: '800',
    color: THEME.colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: THEME.fontSize.sm,
    color: THEME.colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: THEME.spacing.lg,
  },
  authError: {
    backgroundColor: THEME.colors.dangerBg,
    color: THEME.colors.danger,
    padding: THEME.spacing.sm,
    borderRadius: THEME.radius.sm,
    fontSize: THEME.fontSize.sm,
    fontWeight: '600',
    marginBottom: THEME.spacing.md,
  },
  hint: {
    marginTop: THEME.spacing.md,
    fontSize: 12,
    color: THEME.colors.textMuted,
    textAlign: 'center',
  },
});