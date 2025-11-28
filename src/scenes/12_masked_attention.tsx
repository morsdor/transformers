import { makeThemedScene } from '../utils';
/*
SCENE 12: Masked Attention
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] There's one more trick, specific to the Decoder.
[00:04] When generating text, the model shouldn't be able to see the future.
[00:09] If it's predicting the word 'ate', it shouldn't know that 'mouse' comes next.
[00:15] To prevent this, we use Masked Attention.
[00:19] We set the attention scores for all future words to negative infinity.
[00:24] After Softmax, these become zero.
[00:28] This forces the model to only look at past words.
[00:32] It preserves the causal order of time.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const grid = createRef<Layout>();
    const cells: Rect[] = [];
    const maskLabel = createRef<Txt>();

    const size = 4;
    const cellSize = 80;

    view.add(
        <Layout>
            <Txt
                text="Masked Attention"
                y={-400}
                {...TextStyles.h1}
            />

            <Layout ref={grid} width={size * cellSize} height={size * cellSize} wrap="wrap" gap={5}>
                {Array.from({ length: size * size }).map((_, i) => {
                    const row = Math.floor(i / size);
                    const col = i % size;
                    return (
                        <Rect
                            key={i.toString()}
                            ref={el => cells[i] = el}
                            width={cellSize}
                            height={cellSize}
                            fill={Colors.surfaceLight}
                            radius={5}
                        >
                            <Txt text="0.5" fill={Colors.textDim} {...TextStyles.body} />
                        </Rect>
                    );
                })}
            </Layout>

            <Txt
                ref={maskLabel}
                text="Future Tokens Masked"
                y={250}
                {...TextStyles.h2}
                fill={Colors.secondary}
                opacity={0}
            />

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Show Grid
    yield* sequence(0.05, ...cells.map(c => c.opacity(1, 0.5)));

    yield* waitFor(1);

    // Apply Mask
    // Upper triangular matrix (excluding diagonal) should be masked
    const maskedIndices: number[] = [];
    for (let i = 0; i < size * size; i++) {
        const row = Math.floor(i / size);
        const col = i % size;
        if (col > row) {
            maskedIndices.push(i);
        }
    }

    yield* maskLabel().opacity(1, 0.5);

    yield* sequence(0.1, ...maskedIndices.map(i => all(
        cells[i].fill(Colors.surface, 0.5), // Darken
        (cells[i].children()[0] as Txt).text("-∞", 0.5),
        (cells[i].children()[0] as Txt).fill(Colors.secondary, 0.5)
    )));

    yield* waitFor(1);

    // Show Softmax Result (Zero)
    yield* all(
        maskLabel().text("After Softmax -> 0", 0.5),
        ...maskedIndices.map(i => (cells[i].children()[0] as Txt).text("0.0", 0.5))
    );

    // Highlight Valid Region (Lower Triangle)
    const validIndices: number[] = [];
    for (let i = 0; i < size * size; i++) {
        const row = Math.floor(i / size);
        const col = i % size;
        if (col <= row) {
            validIndices.push(i);
        }
    }

    yield* sequence(0.05, ...validIndices.map(i =>
        cells[i].fill(Colors.primary.alpha(0.2), 0.5)
    ));

    yield* waitFor(2);
});


