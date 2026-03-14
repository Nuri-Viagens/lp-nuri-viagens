'use client';

import styled from '@emotion/styled';
import { ElementType, ReactNode } from 'react';
import { theme } from '@/styles';

type TextVariant =
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'subtitle'
    | 'body'
    | 'bodySmall'
    | 'caption'
    | 'korean';

type TextColor = keyof typeof theme.colors | string;

interface TextProps {
    variant?: TextVariant;
    color?: TextColor;
    as?: ElementType;
    children: ReactNode;
    className?: string;
}

const variantStyles: Record<TextVariant, {
    fontSize: string;
    fontWeight: number;
    lineHeight: string;
    fontFamily: string;
    letterSpacing: string;
}> = {
    h1: {
        fontSize: '4rem',
        fontWeight: 700,
        lineHeight: '1.1',
        fontFamily: theme.fonts.title,
        letterSpacing: theme.letterSpacing.title,
    },
    h2: {
        fontSize: '3rem',
        fontWeight: 700,
        lineHeight: '1.15',
        fontFamily: theme.fonts.title,
        letterSpacing: theme.letterSpacing.title,
    },
    h3: {
        fontSize: '2.25rem',
        fontWeight: 600,
        lineHeight: '1.2',
        fontFamily: theme.fonts.title,
        letterSpacing: theme.letterSpacing.title,
    },
    h4: {
        fontSize: '1.75rem',
        fontWeight: 600,
        lineHeight: '1.25',
        fontFamily: theme.fonts.title,
        letterSpacing: theme.letterSpacing.title,
    },
    h5: {
        fontSize: '1.25rem',
        fontWeight: 600,
        lineHeight: '1.3',
        fontFamily: theme.fonts.title,
        letterSpacing: theme.letterSpacing.title,
    },
    h6: {
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: '1.4',
        fontFamily: theme.fonts.title,
        letterSpacing: theme.letterSpacing.title,
    },
    subtitle: {
        fontSize: '1.125rem',
        fontWeight: 500,
        lineHeight: '1.5',
        fontFamily: theme.fonts.body,
        letterSpacing: theme.letterSpacing.body,
    },
    body: {
        fontSize: '1rem',
        fontWeight: 400,
        lineHeight: '1.6',
        fontFamily: theme.fonts.body,
        letterSpacing: theme.letterSpacing.body,
    },
    bodySmall: {
        fontSize: '0.875rem',
        fontWeight: 400,
        lineHeight: '1.6',
        fontFamily: theme.fonts.body,
        letterSpacing: theme.letterSpacing.body,
    },
    caption: {
        fontSize: '0.75rem',
        fontWeight: 400,
        lineHeight: '1.5',
        fontFamily: theme.fonts.body,
        letterSpacing: theme.letterSpacing.body,
    },
    korean: {
        fontSize: '4rem',
        fontWeight: 400,
        lineHeight: '1.6',
        fontFamily: theme.fonts.korean,
        letterSpacing: theme.letterSpacing.body,
    },
};

const defaultTags: Record<TextVariant, ElementType> = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    h6: 'h6',
    subtitle: 'p',
    body: 'p',
    bodySmall: 'p',
    caption: 'span',
    korean: 'span',
};

const getColor = (color: TextColor): string => {
    if (color in theme.colors) {
        return theme.colors[color as keyof typeof theme.colors];
    }
    return color;
};

const StyledText = styled.span<{
    $variant: TextVariant;
    $color: TextColor;
}>`
  font-size: ${({ $variant }) => variantStyles[$variant].fontSize};
  font-weight: ${({ $variant }) => variantStyles[$variant].fontWeight};
  line-height: ${({ $variant }) => variantStyles[$variant].lineHeight};
  font-family: ${({ $variant }) => variantStyles[$variant].fontFamily};
  letter-spacing: ${({ $variant }) => variantStyles[$variant].letterSpacing};
  color: ${({ $color }) => getColor($color)};
  margin: 0;
`;

export function Text({
    variant = 'body',
    color = 'black',
    as,
    children,
    className,
}: TextProps) {
    const tag = as || defaultTags[variant];

    return (
        <StyledText as={tag} $variant={variant} $color={color} className={className}>
            {children}
        </StyledText>
    );
}

export default Text;
