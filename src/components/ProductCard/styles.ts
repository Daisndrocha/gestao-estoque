import { StyleSheet } from 'react-native';
import { THEME } from '../../global/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radius.md,
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.sm,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: THEME.spacing.xs,
  },
  name: {
    flex: 1,
    fontSize: THEME.fontSize.md,
    fontWeight: '700',
    color: THEME.colors.text,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.radius.full,
  },
  badgeAvailable: {
    backgroundColor: THEME.colors.successBg,
  },
  badgeLow: {
    backgroundColor: THEME.colors.warningBg,
  },
  badgeEmpty: {
    backgroundColor: THEME.colors.dangerBg,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  textAvailable: {
    color: THEME.colors.success,
  },
  textLow: {
    color: THEME.colors.warning,
  },
  textEmpty: {
    color: THEME.colors.danger,
  },
  footerRow: {
    marginTop: THEME.spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: THEME.fontSize.md,
    fontWeight: '600',
    color: THEME.colors.primary,
  },
  quantity: {
    fontSize: THEME.fontSize.sm,
    fontWeight: '600',
    color: THEME.colors.textMuted,
  },
});