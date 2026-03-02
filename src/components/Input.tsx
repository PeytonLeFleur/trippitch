import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
  Pressable,
} from 'react-native';
import { colors, radius, spacing, typography } from '../constants/theme';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  variant?: 'default' | 'filled';
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  labelStyle,
  variant = 'default',
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const getInputContainerStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: radius.input,
      paddingHorizontal: spacing.lg,
      minHeight: 52,
    };

    if (variant === 'filled') {
      return {
        ...baseStyle,
        backgroundColor: colors.background.muted,
        borderWidth: 2,
        borderColor: isFocused ? colors.primary.DEFAULT : 'transparent',
      };
    }

    return {
      ...baseStyle,
      backgroundColor: colors.background.card,
      borderWidth: 2,
      borderColor: error
        ? colors.error
        : isFocused
        ? colors.primary.DEFAULT
        : colors.border,
    };
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[styles.label, labelStyle]}>{label}</Text>
      )}

      <View style={getInputContainerStyle()}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        
        <TextInput
          style={[
            styles.input,
            leftIcon && { paddingLeft: spacing.sm },
            rightIcon && { paddingRight: spacing.sm },
            inputStyle,
          ]}
          placeholderTextColor={colors.text.muted}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...textInputProps}
        />

        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </View>

      {(error || hint) && (
        <Text style={[styles.helperText, error && styles.errorText]}>
          {error || hint}
        </Text>
      )}
    </View>
  );
};

// Textarea variant
interface TextAreaProps extends Omit<InputProps, 'multiline' | 'numberOfLines'> {
  rows?: number;
}

export const TextArea: React.FC<TextAreaProps> = ({
  rows = 4,
  inputStyle,
  ...props
}) => {
  return (
    <Input
      multiline
      numberOfLines={rows}
      textAlignVertical="top"
      inputStyle={[{ minHeight: rows * 24, paddingTop: spacing.md }, inputStyle]}
      {...props}
    />
  );
};

// Search Input with built-in icon
interface SearchInputProps extends Omit<InputProps, 'leftIcon'> {}

export const SearchInput: React.FC<SearchInputProps> = (props) => {
  return (
    <Input
      placeholder="Search..."
      variant="filled"
      leftIcon={
        <Text style={{ color: colors.text.muted, fontSize: 16 }}>🔍</Text>
      }
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 14,
    fontFamily: 'DMSans_500Medium',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.primary,
    paddingVertical: spacing.md,
  },
  leftIcon: {
    marginRight: spacing.sm,
  },
  rightIcon: {
    marginLeft: spacing.sm,
  },
  helperText: {
    fontSize: 12,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.muted,
    marginTop: spacing.xs,
    marginLeft: spacing.xs,
  },
  errorText: {
    color: colors.error,
  },
});
