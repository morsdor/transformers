import { makeThemedScene } from '../utils';
/*
SCENE 9: Weighted Sum of Values
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] Finally, we take these probabilities and multiply them by the Value vectors.
[00:06] If a word has a high probability (0.9), we keep 90% of its Value.
[00:12] If it has a low probability (0.01), we only keep 1%.
[00:17] Then, we sum all these weighted Values together.
[00:22] The result is a new representation for our word 'Cat'.
[00:26] But now, it's not just 'Cat'.
[00:29] It's 'Cat' enriched with the context of 'ate' and 'mouse'.
[00:34] It knows what it did and what it ate.
[00:38] This is the output of the Self-Attention layer.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const valueContainer = createRef<Layout>();
    const values: Rect[] = [];
    const probs: Txt[] = [];
    const sumVector = createRef<Rect>();
    const finalLabel = createRef<Txt>();

    const probabilities = [0.1, 0.8, 0.1];
    const words = ["The", "Cat", "Mouse"];

    view.add(
        <Layout>
            <Txt
                text="Weighted Sum"
                y={-400}
                {...TextStyles.h1}
            />

            <Layout ref={valueContainer} gap={60} y={0}>
                {probabilities.map((p, i) => (
                    <Layout key={i.toString()} direction={'column'} alignItems={'center'} gap={20}>
                        <Txt
                            ref={el => probs[i] = el}
                            text={p.toFixed(1)}
                            {...TextStyles.h2}
                            fill={Colors.secondary}
                        />
                        <Rect
                            ref={el => values[i] = el}
                            width={100}
                            height={150}
                            fill={Colors.tertiary}
                            radius={10}
                            opacity={0.5}
                        >
                            <Txt text={words[i]} fill={Colors.surface} {...TextStyles.body} />
                        </Rect>
                    </Layout>
                ))}
            </Layout>

            <Rect
                ref={sumVector}
                y={250}
                width={100}
                height={150}
                fill={Colors.primary}
                radius={10}
                opacity={0}
            >
                <Txt ref={finalLabel} text="New 'Cat'" fill={Colors.surface} {...TextStyles.body} />
            </Rect>

            <Txt
                text="+"
                x={-80}
                y={0}
                {...TextStyles.h1}
                opacity={0}
            />
            <Txt
                text="+"
                x={80}
                y={0}
                {...TextStyles.h1}
                opacity={0}
            />

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Show Values and Probs
    yield* sequence(0.2, ...values.map(v => v.opacity(1, 0.5)));

    yield* waitFor(1);

    // Weighting (Multiply)
    yield* all(
        ...values.map((v, i) => v.opacity(probabilities[i], 1)), // Opacity represents weight
        ...values.map((v, i) => v.scale(0.5 + probabilities[i] * 0.5, 1)) // Scale represents weight
    );

    yield* waitFor(1);

    // Summing
    yield* all(
        ...values.map(v => v.position([0, 250], 1, easeInOutCubic)),
        ...values.map(v => v.opacity(0, 1)),
        ...probs.map(p => p.opacity(0, 0.5)),
        sumVector().opacity(1, 1),
        sumVector().scale(1.2, 0.2).to(1, 0.2)
    );

    yield* waitFor(0.5);

    // Context Enrichment
    yield* finalLabel().text("Context: Ate Mouse", 1);
    yield* sumVector().fill(Colors.secondary, 1); // Change color to show transformation

    yield* waitFor(2);
});


