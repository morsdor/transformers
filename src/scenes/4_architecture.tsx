import { makeThemedScene } from '../utils';
/*
SCENE 4: High-level Architecture
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] Now that we understand the 'Why', let's look at the 'How'.
[00:04] This is the Transformer.
[00:07] It was introduced in the paper 'Attention is All You Need'.
[00:11] Unlike RNNs, it has no recurrence. It processes the entire sequence in parallel.
[00:17] It consists of two main stacks: the Encoder and the Decoder.
[00:22] The Encoder takes the input text and builds a rich understanding of it.
[00:27] It's composed of a stack of identical layers.
[00:31] Each layer has two sub-layers: Multi-Head Self-Attention and a Feed-Forward Network.
[00:38] The Decoder takes the Encoder's output and generates the translation, one word at a time.
[00:44] It also has a stack of layers, but with an extra sub-layer to attend to the Encoder.
[00:50] Let's break down exactly how data flows through this beast,
[00:54] starting with how we represent words.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const encoderStack = createRef<Rect>();
    const decoderStack = createRef<Rect>();
    const title = createRef<Txt>();

    view.add(
        <Layout>
            <Txt
                ref={title}
                text="The Transformer"
                y={-400}
                {...TextStyles.h1}
            />

            {/* Encoder Stack */}
            <Rect
                ref={encoderStack}
                x={-300}
                y={50}
                width={300}
                height={500}
                stroke={Colors.primary}
                lineWidth={4}
                radius={10}
                fill={Colors.surface}
                opacity={0}
            >
                <Txt
                    text="Encoder Stack"
                    y={-270}
                    {...TextStyles.h2}
                    fill={Colors.primary}
                />
                {/* Layers */}
                <Layout direction={'column'} gap={10} y={0}>
                    <Rect width={250} height={80} fill={Colors.surfaceLight} stroke={Colors.primary} lineWidth={2} radius={5}>
                        <Txt text="Layer N" {...TextStyles.body} />
                    </Rect>
                    <Txt text="..." {...TextStyles.body} />
                    <Rect width={250} height={80} fill={Colors.surfaceLight} stroke={Colors.primary} lineWidth={2} radius={5}>
                        <Txt text="Layer 2" {...TextStyles.body} />
                    </Rect>
                    <Rect width={250} height={80} fill={Colors.surfaceLight} stroke={Colors.primary} lineWidth={2} radius={5}>
                        <Txt text="Layer 1" {...TextStyles.body} />
                    </Rect>
                </Layout>
            </Rect>

            {/* Decoder Stack */}
            <Rect
                ref={decoderStack}
                x={300}
                y={50}
                width={300}
                height={500}
                stroke={Colors.secondary}
                lineWidth={4}
                radius={10}
                fill={Colors.surface}
                opacity={0}
            >
                <Txt
                    text="Decoder Stack"
                    y={-270}
                    {...TextStyles.h2}
                    fill={Colors.secondary}
                />
                {/* Layers */}
                <Layout direction={'column'} gap={10} y={0}>
                    <Rect width={250} height={80} fill={Colors.surfaceLight} stroke={Colors.secondary} lineWidth={2} radius={5}>
                        <Txt text="Layer N" {...TextStyles.body} />
                    </Rect>
                    <Txt text="..." {...TextStyles.body} />
                    <Rect width={250} height={80} fill={Colors.surfaceLight} stroke={Colors.secondary} lineWidth={2} radius={5}>
                        <Txt text="Layer 2" {...TextStyles.body} />
                    </Rect>
                    <Rect width={250} height={80} fill={Colors.surfaceLight} stroke={Colors.secondary} lineWidth={2} radius={5}>
                        <Txt text="Layer 1" {...TextStyles.body} />
                    </Rect>
                </Layout>
            </Rect>

            {/* Connection */}
            <Line
                points={[[-150, 0], [150, 0]]}
                stroke={Colors.textDim}
                lineWidth={4}
                endArrow
                arrowSize={15}
                opacity={0.5}
            />

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Show Stacks
    yield* all(
        encoderStack().opacity(1, 1),
        decoderStack().opacity(1, 1)
    );

    yield* waitFor(1);

    // Highlight Encoder
    yield* all(
        encoderStack().scale(1.1, 0.5),
        decoderStack().opacity(0.5, 0.5)
    );

    // Show Encoder Internals (Zoom in concept)
    const encoderInternals = createRef<Rect>();
    view.add(
        <Rect
            ref={encoderInternals}
            x={-300}
            y={50}
            width={250}
            height={200}
            fill={Colors.surface}
            opacity={0}
        >
            <Rect y={-50} width={200} height={60} fill={Colors.tertiary.alpha(0.2)} stroke={Colors.tertiary} lineWidth={2} radius={5}>
                <Txt text="Feed Forward" fontSize={20} fontFamily={TextStyles.fontFamily} fill={Colors.text} />
            </Rect>
            <Rect y={50} width={200} height={60} fill={Colors.primary.alpha(0.2)} stroke={Colors.primary} lineWidth={2} radius={5}>
                <Txt text="Self-Attention" fontSize={20} fontFamily={TextStyles.fontFamily} fill={Colors.text} />
            </Rect>
        </Rect>
    );

    yield* all(
        encoderStack().fill(Colors.surface.alpha(0.9), 0.5), // Dim background
        encoderInternals().opacity(1, 0.5)
    );

    yield* waitFor(2);

    // Reset Encoder
    yield* all(
        encoderStack().scale(1, 0.5),
        encoderStack().fill(Colors.surface, 0.5),
        encoderInternals().opacity(0, 0.5),
        decoderStack().opacity(1, 0.5)
    );

    // Highlight Decoder
    yield* all(
        decoderStack().scale(1.1, 0.5),
        encoderStack().opacity(0.5, 0.5)
    );

    // Show Decoder Internals
    const decoderInternals = createRef<Rect>();
    view.add(
        <Rect
            ref={decoderInternals}
            x={300}
            y={50}
            width={250}
            height={280}
            fill={Colors.surface}
            opacity={0}
        >
            <Rect y={-80} width={200} height={50} fill={Colors.tertiary.alpha(0.2)} stroke={Colors.tertiary} lineWidth={2} radius={5}>
                <Txt text="Feed Forward" fontSize={20} fontFamily={TextStyles.fontFamily} fill={Colors.text} />
            </Rect>
            <Rect y={0} width={200} height={50} fill={Colors.secondary.alpha(0.2)} stroke={Colors.secondary} lineWidth={2} radius={5}>
                <Txt text="Enc-Dec Attn" fontSize={20} fontFamily={TextStyles.fontFamily} fill={Colors.text} />
            </Rect>
            <Rect y={80} width={200} height={50} fill={Colors.primary.alpha(0.2)} stroke={Colors.primary} lineWidth={2} radius={5}>
                <Txt text="Masked Attn" fontSize={20} fontFamily={TextStyles.fontFamily} fill={Colors.text} />
            </Rect>
        </Rect>
    );

    yield* all(
        decoderStack().fill(Colors.surface.alpha(0.9), 0.5),
        decoderInternals().opacity(1, 0.5)
    );

    yield* waitFor(2);

    // Reset All
    yield* all(
        decoderStack().scale(1, 0.5),
        decoderStack().fill(Colors.surface, 0.5),
        decoderInternals().opacity(0, 0.5),
        encoderStack().opacity(1, 0.5)
    );

    yield* waitFor(2);
});


