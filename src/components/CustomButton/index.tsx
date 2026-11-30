import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { THEME } from '../../global/theme';
import { styles } from './styles';

interface CustomButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
}

export function CustomButton({
  title,
  loading = false,
  variant = 'primary',
  disabled,
  ...rest
}: CustomButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={isDisabled}
      style={[
        styles.button,
        variant === 'secondary' ? styles.secondaryButton : undefined,
        isDisabled ? styles.disabled : undefined,
      ]}
      {...rest}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={THEME.colors.surface}
          style={styles.loader}
        />
      )}
      <Text style={styles.text}>{loading ? 'Aguarde...' : title}</Text>
    </TouchableOpacity>
  );
}