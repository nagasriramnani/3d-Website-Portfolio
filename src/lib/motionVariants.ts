/**
 * Centralized Motion Variants — Single-Frame AI Identity Interface
 */
import type { Variants } from 'framer-motion';

/** Hero content shift when panel opens */
export const heroShiftVariants: Variants = {
    centered: {
        x: 0,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
    shifted: {
        x: 0,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
};

/** Mobile hero shift */
export const heroShiftMobileVariants: Variants = {
    centered: {
        x: 0,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
    shifted: {
        x: -60,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
};

/** Panel slide from right */
export const panelVariants: Variants = {
    hidden: {
        x: '100%',
        opacity: 0,
    },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
        x: '100%',
        opacity: 0,
        transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
    },
};

/** Mobile panel slide from bottom */
export const panelMobileVariants: Variants = {
    hidden: {
        y: '100%',
        opacity: 0,
    },
    visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
        y: '100%',
        opacity: 0,
        transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
    },
};

/** Hero text entrance — staggered children */
export const heroContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.4,
        },
    },
};

export const heroChildVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

/** Contact modal */
export const modalBackdropVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const modalContentVariants: Variants = {
    hidden: { opacity: 0, scale: 0.92, y: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    },
    exit: {
        opacity: 0,
        scale: 0.92,
        y: 20,
        transition: { duration: 0.2 },
    },
};

/** Panel content stagger */
export const panelContentVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
};

export const panelItemVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.4, ease: 'easeOut' },
    },
};

/** Subtle pulse for status indicator */
export const pulseVariants: Variants = {
    animate: {
        scale: [1, 1.3, 1],
        opacity: [0.6, 1, 0.6],
        transition: {
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
        },
    },
};
