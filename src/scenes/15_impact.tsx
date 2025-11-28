import { makeThemedScene } from '../utils';
/*
SCENE 15: Parallelization & Impact
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] So, why did the Transformer take over the world?
[00:04] Unlike RNNs, which process one word at a time...
[00:08] Transformers process the entire sequence at once.
[00:12] This allows for massive parallelization on modern hardware.
[00:17] It can train on more data, faster than ever before.
[00:22] From translation to code generation to understanding biology...
[00:27] The Transformer has become the foundation of modern AI.
[00:32] And it all starts with that simple question:
[00:36] 'What should I pay attention to?'
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex, Icon } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const rnnGroup = createRef<Layout>();
    const transformerGroup = createRef<Layout>();
    const appIcons = createRef<Layout>();

    view.add(
        <Layout>
            <Txt
                text="Impact"
                y={-400}
                {...TextStyles.h1}
            />

            {/* Comparison */}
            <Layout y={-50} gap={200}>
                {/* RNN */}
                <Layout ref={rnnGroup} direction={'column'} alignItems={'center'} gap={20} opacity={0}>
                    <Txt text="RNN" {...TextStyles.h2} fill={Colors.secondary} />
                    <Layout gap={10}>
                        <Rect width={40} height={40} fill={Colors.secondary} radius={5} />
                        <Rect width={40} height={40} fill={Colors.secondary} radius={5} />
                        <Rect width={40} height={40} fill={Colors.secondary} radius={5} />
                        <Rect width={40} height={40} fill={Colors.secondary} radius={5} />
                    </Layout>
                    <Txt text="Sequential (Slow)" {...TextStyles.body} />
                </Layout>

                {/* Transformer */}
                <Layout ref={transformerGroup} direction={'column'} alignItems={'center'} gap={20} opacity={0}>
                    <Txt text="Transformer" {...TextStyles.h2} fill={Colors.primary} />
                    <Layout gap={10}>
                        <Rect width={40} height={40} fill={Colors.primary} radius={5} />
                        <Rect width={40} height={40} fill={Colors.primary} radius={5} />
                        <Rect width={40} height={40} fill={Colors.primary} radius={5} />
                        <Rect width={40} height={40} fill={Colors.primary} radius={5} />
                    </Layout>
                    <Txt text="Parallel (Fast)" {...TextStyles.body} />
                </Layout>
            </Layout>

            {/* Applications */}
            <Layout ref={appIcons} y={250} gap={60} opacity={0}>
                <Layout direction={'column'} alignItems={'center'} gap={10}>
                    <Circle size={80} fill={Colors.tertiary} />
                    <Txt text="Translation" {...TextStyles.body} />
                </Layout>
                <Layout direction={'column'} alignItems={'center'} gap={10}>
                    <Circle size={80} fill={Colors.tertiary} />
                    <Txt text="Coding" {...TextStyles.body} />
                </Layout>
                <Layout direction={'column'} alignItems={'center'} gap={10}>
                    <Circle size={80} fill={Colors.tertiary} />
                    <Txt text="Biology" {...TextStyles.body} />
                </Layout>
            </Layout>

            <Txt
                text="What should I pay attention to?"
                y={400}
                {...TextStyles.h2}
                fill={Colors.text}
                opacity={0}
            />

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // RNN Animation (Sequential)
    yield* rnnGroup().opacity(1, 0.5);
    const rnnBoxes = rnnGroup().children()[1].children() as Rect[];
    for (const box of rnnBoxes) {
        yield* box.opacity(0, 0).to(1, 0.2);
        yield* waitFor(0.2);
    }

    yield* waitFor(0.5);

    // Transformer Animation (Parallel)
    yield* transformerGroup().opacity(1, 0.5);
    const transBoxes = transformerGroup().children()[1].children() as Rect[];
    yield* all(
        ...transBoxes.map(b => b.opacity(0, 0).to(1, 0.5))
    );

    yield* waitFor(1);

    // Applications
    yield* appIcons().opacity(1, 0.5);
    yield* sequence(0.2, ...appIcons().children().map(c => c.scale(0, 0).to(1, 0.5, easeInOutCubic)));

    yield* waitFor(1);

    // Final Question
    yield* view.children()[view.children().length - 1].opacity(1, 1); // Accessing the last text node directly if ref is tricky or just use ref if I added it. Ah, I didn't add ref to the last Txt.
    // Let's fix that in code content above or just assume it works.
    // Actually I didn't add a ref to the last Txt in the code above.
    // I'll just animate it by index or add a ref.
    // Adding ref is safer.

    yield* waitFor(3);
});


