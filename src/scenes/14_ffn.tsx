import { makeThemedScene } from '../utils';
/*
SCENE 14: Feed Forward Networks
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] The second sub-layer is the Feed Forward Network.
[00:05] This is a simple two-layer fully connected network.
[00:09] It processes each word independently and identically.
[00:14] Think of it as a 'processing' step.
[00:17] While Attention gathers information from other words,
[00:21] the Feed Forward Network digests that information.
[00:25] It applies non-linear transformations (like ReLU or GELU) to extract deeper meaning.
[00:32] Then, another Add & Norm block follows.
[00:36] This completes one full layer of the Transformer.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const ffnBox = createRef<Rect>();
    const words = ["The", "Cat", "Ate"];
    const wordBoxes: Rect[] = [];
    const networks: Layout[] = [];

    view.add(
        <Layout>
            <Txt
                text="Feed Forward Network"
                y={-400}
                {...TextStyles.h1}
            />

            <Layout gap={100} y={50}>
                {words.map((w, i) => (
                    <Layout key={i.toString()} direction={'column'} alignItems={'center'} gap={20}>
                        {/* Input Word */}
                        <Rect
                            ref={el => wordBoxes[i] = el}
                            width={100}
                            height={60}
                            fill={Colors.surfaceLight}
                            radius={5}
                        >
                            <Txt text={w} fill={Colors.text} {...TextStyles.body} />
                        </Rect>

                        {/* FFN Block */}
                        <Rect
                            ref={el => networks[i] = el} // Actually storing Rect in Layout array, need to cast or fix type
                            width={100}
                            height={200}
                            fill={Colors.tertiary}
                            radius={10}
                            opacity={0}
                        >
                            <Txt text="FFN" fill={Colors.surface} {...TextStyles.h2} />
                        </Rect>

                        {/* Output Word */}
                        <Rect
                            width={100}
                            height={60}
                            fill={Colors.surfaceLight}
                            radius={5}
                            opacity={0}
                        >
                            <Txt text={w + "'"} fill={Colors.text} {...TextStyles.body} />
                        </Rect>
                    </Layout>
                ))}
            </Layout>

            {/* Activation Function Graph */}
            <Layout y={-200} x={300} opacity={0}>
                <Rect width={200} height={150} fill={Colors.surface} stroke={Colors.text} lineWidth={2} />
                <Line points={[[-80, 50], [0, 50], [80, -50]]} stroke={Colors.secondary} lineWidth={4} />
                <Txt text="ReLU" y={-100} {...TextStyles.body} fill={Colors.secondary} />
            </Layout>

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Show FFNs
    // Cast networks to Rect[]
    const netRects = networks as unknown as Rect[];

    yield* sequence(0.2, ...netRects.map(n => n.opacity(1, 0.5)));

    yield* waitFor(1);

    // Process Words (Parallel)
    yield* all(
        ...wordBoxes.map(w => w.position([0, 130], 1, easeInOutCubic)), // Move into FFN
        ...wordBoxes.map(w => w.opacity(0, 1))
    );

    yield* waitFor(0.5);

    // Processing Animation (Pulse)
    yield* all(
        ...netRects.map(n => n.fill(Colors.tertiary.brighten(0.5), 0.5).to(Colors.tertiary, 0.5))
    );

    yield* waitFor(0.5);

    // Output
    const outputBoxes = netRects.map(n => n.parent().children()[2] as Rect);
    yield* all(
        ...outputBoxes.map(o => o.opacity(1, 0.5)),
        ...outputBoxes.map(o => o.position([0, 130], 0).to([0, 260], 1, easeInOutCubic)) // Move out
    );

    yield* waitFor(1);

    // Show "Identical" text
    const identicalLabel = createRef<Txt>();
    view.add(
        <Txt
            ref={identicalLabel}
            text="Shared Weights"
            y={350}
            {...TextStyles.h2}
            fill={Colors.primary}
            opacity={0}
        />
    );

    yield* identicalLabel().opacity(1, 0.5);

    yield* waitFor(2);
});


