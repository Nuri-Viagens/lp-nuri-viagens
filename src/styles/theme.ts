export const theme = {
    colors: {
        // Base colors
        black: '#050505',
        white: '#fbfbfb',

        // Primary palette
        primary: '#E087AB',
        primaryLight: '#F2CBCF',

        // Gray variations
        grayLight: '#999999',      // For light descriptions contrast
        grayDark: '#666666',       // For dark descriptions contrast

        // Line colors
        lineLight: '#777777',      // Lines on white background
        lineDark: '#333333',       // Lines on dark background

        // Background variations
        bgLight: '#fbfbfb',        // Slightly off-white for sections
        bgDark: '#0a0a0a',         // Slightly lighter than black
    },

    fonts: {
        title: 'var(--font-dm-sans)',
        body: 'var(--font-urbanist)',
        korean: 'var(--font-kopub-batang)',
    },

    letterSpacing: {
        title: '-0.05em',   // -4% for titles
        body: '-0.02em',    // -2% for body/description
    },
} as const;

export type Theme = typeof theme;
