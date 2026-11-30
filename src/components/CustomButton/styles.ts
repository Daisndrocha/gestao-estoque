import { StyleSheet } from 'react-native';
import { THEME } from '../../global/theme';

export const styles = StyleSheet.create({
  button: {
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radius.md,
    paddingVertical: 14,
    paddingHorizontal: THEME.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  secondaryButton: {
    backgroundColor: THEME.colors.secondary,
  },
  disabled: {
    opacity: 0.65,
  },
  text: {
    color: THEME.colors.surface,
    fontSize: THEME.fontSize.md,
    fontWeight: '700',
  },
  loader: {
    marginRight: THEME.spacing.xs,
  },
});