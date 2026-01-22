/**
 * Swiss Design Button Component
 * =============================
 * A reusable button following Swiss International typography-first design.
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { colors, typography, spacing, borders } from '../../theme/swiss';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export default function Button({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    fullWidth = false,
    style,
    textStyle,
}: ButtonProps) {
    const buttonStyles = [
        styles.base,
        styles[variant],
        styles[`size_${size}`],
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
    ];

    const textStyles = [
        styles.text,
        styles[`text_${variant}`],
        styles[`textSize_${size}`],
        disabled && styles.textDisabled,
        textStyle,
    ];

    return (
        <TouchableOpacity
            style={buttonStyles}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator
                    color={variant === 'primary' ? colors.textInverse : colors.textPrimary}
                    size="small"
                />
            ) : (
                <Text style={textStyles}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    base: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: borders.default,
        borderColor: colors.border,
    },

    // Variants
    primary: {
        backgroundColor: colors.accent,
        borderColor: colors.border,
    },
    secondary: {
        backgroundColor: colors.foreground,
        borderColor: colors.border,
    },
    outline: {
        backgroundColor: colors.background,
        borderColor: colors.border,
    },
    ghost: {
        backgroundColor: 'transparent',
        borderWidth: 0,
    },

    // Sizes
    size_sm: {
        paddingVertical: spacing[2],
        paddingHorizontal: spacing[4],
        minHeight: 36,
    },
    size_md: {
        paddingVertical: spacing[3],
        paddingHorizontal: spacing[6],
        minHeight: 48,
    },
    size_lg: {
        paddingVertical: spacing[4],
        paddingHorizontal: spacing[8],
        minHeight: 56,
    },

    fullWidth: {
        width: '100%',
    },

    disabled: {
        opacity: 0.5,
    },

    // Text styles
    text: {
        fontFamily: typography.fontFamily,
        fontWeight: typography.weights.bold,
        letterSpacing: typography.tracking.wide,
        textTransform: 'uppercase',
    },
    text_primary: {
        color: colors.textInverse,
    },
    text_secondary: {
        color: colors.textInverse,
    },
    text_outline: {
        color: colors.textPrimary,
    },
    text_ghost: {
        color: colors.accent,
    },

    textSize_sm: {
        fontSize: typography.sizes.xs,
    },
    textSize_md: {
        fontSize: typography.sizes.sm,
    },
    textSize_lg: {
        fontSize: typography.sizes.base,
    },

    textDisabled: {
        color: colors.textMuted,
    },
});
