import { StyleSheet } from 'react-native';
import { THEME } from '../../global/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    padding: THEME.spacing.md,
  },
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radius.lg,
    padding: THEME.spacing.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  title: {
    fontSize: THEME.fontSize.lg,
    fontWeight: '800',
    color: THEME.colors.text,
    marginBottom: THEME.spacing.md,
  },
  feedbackSuccess: {
    marginTop: THEME.spacing.sm,
    backgroundColor: THEME.colors.successBg,
    color: THEME.colors.success,
    padding: THEME.spacing.sm,
    borderRadius: THEME.radius.sm,
    fontWeight: '600',
    fontSize: THEME.fontSize.sm,
  },
});