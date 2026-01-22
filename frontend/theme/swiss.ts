// Swiss International Design System Tokens

export const colors = {
    // Primary Colors
    background: '#FFFFFF',
    foreground: '#000000',
    muted: '#F2F2F2',
    accent: '#FF3000', // Swiss Red
    border: '#000000',

    // Semantic Colors
    success: '#000000',
    error: '#FF3000',

    // Text Colors
    textPrimary: '#000000',
    textSecondary: '#666666',
    textMuted: '#999999',
    textInverse: '#FFFFFF',
};

export const typography = {
    // Font Family
    fontFamily: 'Inter',

    // Font Sizes (Swiss scale - massive headlines)
    sizes: {
        xs: 10,
        sm: 12,
        base: 14,
        lg: 16,
        xl: 20,
        '2xl': 24,
        '3xl': 30,
        '4xl': 36,
        '5xl': 48,
        '6xl': 60,
        '7xl': 72,
        '8xl': 96,
        '9xl': 128,
    },

    // Font Weights
    weights: {
        regular: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
        black: '900' as const,
    },

    // Letter Spacing
    tracking: {
        tighter: -2,
        tight: -1,
        normal: 0,
        wide: 1,
        wider: 2,
        widest: 4,
    },
};

export const spacing = {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
    16: 64,
    20: 80,
    24: 96,
};

export const borders = {
    none: 0,
    thin: 1,
    default: 2,
    thick: 4,
    heavy: 8,
};

// No rounded corners in Swiss style
export const radius = {
    none: 0,
};

// Subject colors for JEE
export const subjectColors = {
    Mathematics: '#FF3000',
    Physics: '#000000',
    Chemistry: '#666666',
};

export default {
    colors,
    typography,
    spacing,
    borders,
    radius,
    subjectColors,
};
