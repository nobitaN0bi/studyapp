/**
 * Swiss Design Card Component
 * ===========================
 * A minimal card with heavy borders following Swiss design language.
 */

import React, { ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { colors, typography, spacing, borders } from '../../theme/swiss';

interface CardProps {
    children: ReactNode;
    title?: string;
    subtitle?: string;
    onPress?: () => void;
    variant?: 'default' | 'accent' | 'muted';
    style?: ViewStyle;
}

export default function Card({
    children,
    title,
    subtitle,
    onPress,
    variant = 'default',
    style,
}: CardProps) {
    const Wrapper = onPress ? TouchableOpacity : View;

    return (
        <Wrapper
            style={[styles.container, styles[variant], style]}
            onPress={onPress}
            activeOpacity={0.9}
        >
            {(title || subtitle) && (
                <View style={styles.header}>
                    {subtitle && (
                        <Text style={styles.subtitle}>{subtitle}</Text>
                    )}
                    {title && (
                        <Text style={styles.title}>{title}</Text>
                    )}
                </View>
            )}
            <View style={styles.content}>
                {children}
            </View>
        </Wrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        borderWidth: borders.default,
        borderColor: colors.border,
        backgroundColor: colors.background,
    },

    // Variants
    default: {
        backgroundColor: colors.background,
    },
    accent: {
        backgroundColor: colors.accent,
        borderColor: colors.border,
    },
    muted: {
        backgroundColor: colors.muted,
    },

    header: {
        padding: spacing[4],
        borderBottomWidth: borders.default,
        borderBottomColor: colors.border,
    },

    subtitle: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes.xs,
        fontWeight: typography.weights.bold,
        color: colors.accent,
        letterSpacing: typography.tracking.wider,
        textTransform: 'uppercase',
        marginBottom: spacing[1],
    },

    title: {
        fontFamily: typography.fontFamily,
        fontSize: typography.sizes['2xl'],
        fontWeight: typography.weights.black,
        color: colors.textPrimary,
        letterSpacing: typography.tracking.tight,
    },

    content: {
        padding: spacing[4],
    },
});
