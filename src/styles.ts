import { Color } from '@motion-canvas/core';

export const Colors = {
    background: new Color('#141414'),
    surface: new Color('#1e1e1e'),
    surfaceLight: new Color('#2a2a2a'),

    primary: new Color('#00f0ff'), // Cyan
    secondary: new Color('#ff0055'), // Magenta
    tertiary: new Color('#ffcc00'), // Yellow

    text: new Color('#ffffff'),
    textDim: new Color('#888888'),

    grid: new Color('#333333'),
};

export const TextStyles = {
    fontFamily: 'JetBrains Mono, monospace',
    h1: {
        fontSize: 64,
        fontWeight: 700,
        fill: Colors.text,
        fontFamily: 'JetBrains Mono, monospace',
    },
    h2: {
        fontSize: 48,
        fontWeight: 600,
        fill: Colors.text,
        fontFamily: 'JetBrains Mono, monospace',
    },
    body: {
        fontSize: 28,
        fontWeight: 400,
        fill: Colors.textDim,
        fontFamily: 'JetBrains Mono, monospace',
    },
    code: {
        fontSize: 24,
        fontFamily: 'JetBrains Mono, monospace',
        fill: Colors.primary,
    }
};
