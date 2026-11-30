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
  selectLabel: {
    fontSize: THEME.fontSize.sm,
    fontWeight: '600',
    color: THEME.colors.text,
    marginBottom: THEME.spacing.xs,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.md,
    padding: 12,
    marginBottom: THEME.spacing.sm,
  },
  dropdownText: {
    fontSize: THEME.fontSize.md,
    color: THEME.colors.text,
    flex: 1,
  },
  dropdownList: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.md,
    marginBottom: THEME.spacing.md,
    backgroundColor: THEME.colors.background,
    overflow: 'hidden',
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dropdownItemSelected: {
    backgroundColor: THEME.colors.successBg,
  },
  dropdownItemName: {
    fontSize: THEME.fontSize.sm,
    fontWeight: '600',
    color: THEME.colors.text,
  },
  dropdownItemStock: {
    fontSize: THEME.fontSize.sm,
    color: THEME.colors.textMuted,
  },
  msgSuccess: {
    marginTop: THEME.spacing.sm,
    backgroundColor: THEME.colors.successBg,
    color: THEME.colors.success,
    padding: THEME.spacing.sm,
    borderRadius: THEME.radius.sm,
    fontWeight: '600',
  },
  msgError: {
    marginTop: THEME.spacing.sm,
    backgroundColor: THEME.colors.dangerBg,
    color: THEME.colors.danger,
    padding: THEME.spacing.sm,
    borderRadius: THEME.radius.sm,
    fontWeight: '600',
  },
});