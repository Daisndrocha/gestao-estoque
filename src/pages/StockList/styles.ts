import { StyleSheet } from 'react-native';
import { THEME } from '../../global/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    padding: THEME.spacing.md,
  },
  title: {
    fontSize: THEME.fontSize.lg,
    fontWeight: '800',
    color: THEME.colors.text,
    marginBottom: THEME.spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
    marginBottom: THEME.spacing.md,
  },
  summaryBox: {
    flex: 1,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radius.md,
    padding: THEME.spacing.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  summaryLabel: {
    fontSize: 12,
    color: THEME.colors.textMuted,
  },
  summaryValue: {
    fontSize: THEME.fontSize.lg,
    fontWeight: '800',
    color: THEME.colors.text,
    marginTop: 2,
  },
  alertValue: {
    color: THEME.colors.warning,
  },
  emptyText: {
    textAlign: 'center',
    color: THEME.colors.textMuted,
    marginTop: THEME.spacing.lg,
  },
});