import { makeThemedScene } from '../utils';
/*
SCENE 2: The Information Bottleneck
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] In a sequence-to-sequence task, like translation, we have an Encoder and a Decoder.
[00:06] The Encoder processes the input sentence 'The quick brown fox' into that final hidden state.
[00:12] This single vector, this 'Context Vector', must contain the *entire* meaning of the sentence.
[00:19] The Decoder then uses this vector to generate the translation.
[00:23] But imagine if the sentence was 100 words long. Or 1000.
[00:28] Forcing all that information into a fixed-size vector is a bottleneck.
[00:33] It's like trying to summarize a whole book into a single word.
[00:37] Details get lost. Nuance is crushed.
[00:41] This bottleneck limited the performance of early neural translation models.
[00:46] We needed a way to let the Decoder look at *any* part of the input sequence,
[00:51] not just the final compressed summary.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const encoder = createRef<Rect>();
    const decoder = createRef<Rect>();
    const contextVector = createRef<Circle>();
    const connectionLine = createRef<Line>();
    const sentenceContainer = createRef<Layout>();

    const words = ["The", "quick", "brown", "fox"];
    const longWords = ["In", "a", "galaxy", "far", "far", "away", "there", "was", "a", "period", "of", "civil", "war", "rebel", "spaceships", "striking", "from", "a", "hidden", "base"];

    view.add(
        <Layout>
            <Txt
                text="The Information Bottleneck"
                y={-400}
                {...TextStyles.h1}
            />

            {/* Encoder */}
            <Rect
                ref={encoder}
                x={-400}
                width={250}
                height={400}
                stroke={Colors.primary}
                lineWidth={4}
                radius={20}
                fill={Colors.surface}
            >
                <Txt
                    text="Encoder"
                    y={-160}
                    {...TextStyles.h2}
                    fill={Colors.primary}
                />
            </Rect>

            {/* Decoder */}
            <Rect
                ref={decoder}
                x={400}
                width={250}
                height={400}
                stroke={Colors.secondary}
                lineWidth={4}
                radius={20}
                fill={Colors.surface}
            >
                <Txt
                    text="Decoder"
                    y={-160}
                    {...TextStyles.h2}
                    fill={Colors.secondary}
                />
            </Rect>

            {/* Connection */}
            <Line
                ref={connectionLine}
                points={[[-275, 0], [275, 0]]}
                stroke={Colors.textDim}
                lineWidth={4}
                endArrow
                arrowSize={15}
            />

            {/* Context Vector */}
            <Circle
                ref={contextVector}
                size={60}
                fill={Colors.tertiary}
                position={[-275, 0]} // Start at encoder output
                opacity={0}
            >
                <Txt
                    text="v"
                    {...TextStyles.code}
                    fill={Colors.surface}
                />
            </Circle>

            {/* Input Words */}
            <Layout ref={sentenceContainer} x={-600} y={100} direction={'column'} gap={20}>
                {words.map((w, i) => (
                    <Txt
                        key={i.toString()}
                        text={w}
                        {...TextStyles.body}
                        opacity={0}
                    />
                ))}
            </Layout>
        </Layout>
    );

    // Intro

    yield* waitFor(1);

    // Move strained vector
    yield* contextVector().position([275, 0], 2, easeInOutCubic);

    // Show "Bottleneck" label
    const bottleneckLabel = createRef<Txt>();
    view.add(
        <Txt
            ref={bottleneckLabel}
            text="BOTTLENECK"
            y={100}
            {...TextStyles.h1}
            fill={Colors.secondary}
            opacity={0}
            scale={2}
        />
    );

    yield* all(
        bottleneckLabel().opacity(1, 0.5),
        bottleneckLabel().scale(1, 0.5, easeInOutCubic)
    );

    yield* waitFor(2);
});


