/**
 * Swiss Design Input Component
 * ============================
 * A typography-first text input with Swiss styling.
 */

import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, typography, spacing, borders } from '../../theme/swiss';

interface InputProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    label?: string;
    error?: string;
    multiline?: boolean;
    numberOfLines?: number;
    secureTextEntry?: boolean;
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
    style?: ViewStyle;
}

export default function Input({
    value,
    onChangeText,
    placeholder,
    label,
    error,
    multiline = false,
    numberOfLines = 1,
    secureTextEntry = false,
    autoCapitalize = 'sentences',
    keyboardType = 'default',
    style,
}: InputProps) {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={[styles.container, style]}>
            {label && (
                <Text style={styles.label}>{label}</Text>
            )}
            <View style={[
                styles.inputWrapper,
                isFocused && styles.inputFocused,
                error && styles.inputError,
            ]}>
                <TextInput
                    style={[
                        styles.input,
                        multiline && styles.inputMultiline,
                    ]}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={colors.textMuted}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    secureTextEntry={secureTextEntry}
                    autoCapitalize={autoCapitalize}
                    keyboardType={keyboardType}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                />
            </View>
            {error && (
                <Text style={styles.error}>{error}</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing[4],
    },

    label: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.textSecondary,
        letterSpacing: typography.tracking.wider,
        textTransform: 'uppercase',
        marginBottom: spacing[2],
    },

    inputWrapper: {
        borderWidth: borders.default,
        borderColor: colors.border,
        backgroundColor: colors.background,
    },

    inputFocused: {
        borderColor: colors.accent,
        borderWidth: borders.thick,
    },

    inputError: {
        borderColor: colors.error,
    },

    input: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.lg,
        fontWeight: typography.weights.medium,
        color: colors.textPrimary,
        paddingVertical: spacing[4],
        paddingHorizontal: spacing[4],
        minHeight: 52,
    },

    inputMultiline: {
        minHeight: 120,
        textAlignVertical: 'top',
    },

    error: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.semibold,
        color: colors.error,
        marginTop: spacing[2],
        letterSpacing: typography.tracking.wide,
    },
});
