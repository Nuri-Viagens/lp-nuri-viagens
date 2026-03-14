import type { Variants } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const viewportReveal = {
    once: true,
    amount: 0.18,
} as const;

export const sectionStagger: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.06,
        },
    },
};

export const revealUp: Variants = {
    hidden: {
        opacity: 0,
        y: 18,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.9,
            ease: EASE_OUT,
        },
    },
};

export const revealSoft: Variants = {
    hidden: {
        opacity: 0,
        y: 12,
        scale: 0.99,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.86,
            ease: EASE_OUT,
        },
    },
};

export const revealFade: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.84,
            ease: EASE_OUT,
        },
    },
};
