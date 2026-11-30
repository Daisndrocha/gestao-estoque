import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../../global/theme';
import { styles } from './styles';

interface CustomInputProps extends TextInputProps {
  label: string;
  error?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
}

export function CustomInput({ label, error, iconName, style, ...rest }: CustomInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrapper, error ? styles.inputError : undefined]}>
        {iconName && (
          <Ionicons
            name={iconName}
            size={20}
            color={error ? THEME.colors.danger : THEME.colors.textMuted}
            style={styles.icon}
          />
        )}
        <TextInput
          placeholderTextColor={THEME.colors.textMuted}
          style={[styles.input, style]}
          {...rest}
        />
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}