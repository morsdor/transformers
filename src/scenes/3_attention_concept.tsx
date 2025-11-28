import { makeThemedScene } from '../utils';
/*
SCENE 3: Attention Concept
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] So, how do we solve the bottleneck?
[00:03] We introduce Attention.
[00:06] Instead of just looking at the final context vector, the Decoder can now 'attend' to all the Encoder's hidden states.
[00:13] Think of it like a searchlight.
[00:16] When the Decoder wants to generate the word 'zone' (for 'area'), it shines its light on the input word 'area'.
[00:23] It calculates a score—an 'Attention Score'—for each input word.
[00:28] High score means 'pay attention to this'. Low score means 'ignore'.
[00:33] Then, it creates a weighted average of these states.
[00:37] This new context vector is dynamic. It changes for every word we generate.
[00:43] This mechanism allows the model to focus on relevant information,
[00:47] no matter how far back it is in the sequence.
[00:50] It broke the bottleneck.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const encoderStates = createRef<Layout>();
    const decoderState = createRef<Circle>();
    const searchlight = createRef<Line>();
    const attentionScores = createRef<Layout>();

    const words = ["The", "quick", "brown", "fox"];
    const stateRefs: Circle[] = [];
    const scoreRefs: Rect[] = [];

    view.add(
        <Layout>
            <Txt
                text="Attention Mechanism"
                y={-400}
                {...TextStyles.h1}
            />

            {/* Encoder States */}
            <Layout ref={encoderStates} x={-300} gap={80} layout={false}>
                {words.map((word, i) => (
                    <Layout key={i.toString()} x={i * 150} y={0}>
                        <Circle
                            ref={el => stateRefs[i] = el}
                            size={80}
                            fill={Colors.surfaceLight}
                            stroke={Colors.primary}
                            lineWidth={4}
                        >
                            <Txt
                                text={`h${i}`}
                                {...TextStyles.h2}
                                fill={Colors.primary}
                            />
                        </Circle>
                        <Txt
                            text={word}
                            y={80}
                            {...TextStyles.body}
                        />
                    </Layout>
                ))}
            </Layout>

            {/* Decoder State */}
            <Circle
                ref={decoderState}
                x={0}
                y={300}
                size={100}
                fill={Colors.surface}
                stroke={Colors.secondary}
                lineWidth={4}
                opacity={0}
            >
                <Txt
                    text="Dec"
                    {...TextStyles.h2}
                    fill={Colors.secondary}
                />
            </Circle>

            {/* Searchlight Beam */}
            <Line
                ref={searchlight}
                points={[[0, 300], [0, 0]]}
                stroke={Colors.tertiary}
                lineWidth={0}
                endArrow
                arrowSize={20}
                opacity={0.5}
            />

            {/* Attention Scores (Bar Chart) */}
            <Layout ref={attentionScores} x={-300} y={-150} gap={130} layout={false}>
                {words.map((_, i) => (
                    <Rect
                        key={`score-${i}`}
                        ref={el => scoreRefs[i] = el}
                        x={i * 150}
                        y={0}
                        width={40}
                        height={0}
                        fill={Colors.tertiary}
                        opacity={0.8}
                        offset={[0, 1]} // Grow upwards
                    />
                ))}
            </Layout>

        </Layout>
    );

    // Center the encoder states
    encoderStates().position([-225, 0]);
    attentionScores().position([-225, -100]);

    // Intro
    yield* waitFor(1);

    // Show Decoder
    yield* decoderState().opacity(1, 1);
    yield* waitFor(0.5);

    // Searchlight Analogy
    // Beam connects decoder to states
    yield* searchlight().lineWidth(4, 0.5);

    // Scan through states
    for (let i = 0; i < words.length; i++) {
        const targetPos = stateRefs[i].parent().position().add(encoderStates().position());
        yield* searchlight().points([decoderState().position(), targetPos], 0.5, easeInOutCubic);

        // Highlight state
        yield* stateRefs[i].fill(Colors.primary.alpha(0.5), 0.2).to(Colors.surfaceLight, 0.2);
    }

    yield* waitFor(0.5);

    // Calculate Scores (Focus on "brown")
    // Let's say we are generating a word related to "brown"
    const scores = [0.1, 0.1, 0.7, 0.1]; // High score for "brown"

    // Move beam to "brown" (index 2)
    const brownPos = stateRefs[2].parent().position().add(encoderStates().position());
    yield* searchlight().points([decoderState().position(), brownPos], 0.5);
    yield* searchlight().stroke(Colors.tertiary, 0.5); // Turn yellow

    // Show scores appearing
    yield* all(
        ...scoreRefs.map((bar, i) => bar.height(scores[i] * 150, 0.5, easeInOutCubic))
    );

    yield* waitFor(1);

    // Weighted Sum Visualization
    // Pull copies of states towards decoder
    const weightedSumCircle = createRef<Circle>();
    view.add(
        <Circle
            ref={weightedSumCircle}
            position={decoderState().position()}
            size={0}
            fill={Colors.tertiary}
            opacity={0.5}
        />
    );

    yield* all(
        weightedSumCircle().size(100, 1),
        weightedSumCircle().opacity(0, 1), // Absorb into decoder
        decoderState().fill(Colors.tertiary.alpha(0.2), 1)
    );

    yield* waitFor(1);

    // Dynamic Context Label
    const dynamicLabel = createRef<Txt>();
    view.add(
        <Txt
            ref={dynamicLabel}
            text="Dynamic Context"
            position={decoderState().position().add([0, 100])}
            {...TextStyles.h2}
            fill={Colors.tertiary}
            opacity={0}
        />
    );

    yield* dynamicLabel().opacity(1, 0.5);

    yield* waitFor(2);
});


