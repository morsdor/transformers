import { makeThemedScene } from '../utils';
/*
SCENE 5: Embeddings & Positional Encodings
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] Before the Encoder can process text, we must convert words into numbers.
[00:05] We use Embeddings.
[00:08] Each word becomes a vector of numbers, representing its meaning in a high-dimensional space.
[00:14] But there's a problem.
[00:17] Since the Transformer processes all words in parallel, it has no sense of order.
[00:22] 'The cat ate the mouse' and 'The mouse ate the cat' would look the same to the network.
[00:29] To fix this, we inject 'Positional Encodings'.
[00:33] We add a unique pattern to each word's embedding based on its position.
[00:38] These patterns are generated using sine and cosine waves of different frequencies.
[00:44] Now, the model knows not just *what* the word is, but *where* it is.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const wordLabel = createRef<Txt>();
    const vectorBox = createRef<Rect>();
    const vectorValues = createRef<Txt>();
    const sineWave = createRef<Line>();
    const positionLabel = createRef<Txt>();

    view.add(
        <Layout>
            <Txt
                text="Embeddings & Position"
                y={-400}
                {...TextStyles.h1}
            />

            {/* Word to Vector */}
            <Txt
                ref={wordLabel}
                text="King"
                y={0}
                {...TextStyles.h2}
                fill={Colors.text}
            />

            <Rect
                ref={vectorBox}
                y={100}
                width={400}
                height={60}
                stroke={Colors.primary}
                lineWidth={4}
                radius={10}
                fill={Colors.surface}
                opacity={0}
            >
                <Txt
                    ref={vectorValues}
                    text="[0.12, -0.45, 0.88, ...]"
                    {...TextStyles.code}
                    fill={Colors.primary}
                />
            </Rect>

            {/* Positional Encoding Visualization */}
            <Line
                ref={sineWave}
                stroke={Colors.secondary}
                lineWidth={4}
                points={[]}
                y={100}
                opacity={0}
            />

            <Txt
                ref={positionLabel}
                text=""
                y={200}
                {...TextStyles.body}
                fill={Colors.secondary}
            />

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Word to Vector Animation
    yield* all(
        wordLabel().y(-100, 1, easeInOutCubic),
        vectorBox().opacity(1, 1),
        vectorBox().y(0, 1, easeInOutCubic)
    );

    yield* waitFor(1);

    // The Problem (Parallelism)
    // Show multiple words appearing without order
    const sentence = ["The", "cat", "ate", "the", "mouse"];
    const wordRefs: Txt[] = [];

    const sentenceGroup = createRef<Layout>();
    view.add(
        <Layout ref={sentenceGroup} y={200} gap={20}>
            {sentence.map((w, i) => (
                <Txt
                    key={i.toString()}
                    ref={el => wordRefs[i] = el}
                    text={w}
                    {...TextStyles.body}
                    opacity={0}
                />
            ))}
        </Layout>
    );

    yield* sequence(0.1, ...wordRefs.map(w => w.opacity(1, 0.5)));

    yield* waitFor(0.5);

    // Jumble them
    yield* all(
        wordRefs[1].position([200, 0], 0.5), // cat
        wordRefs[4].position([-200, 0], 0.5) // mouse
    );

    yield* waitFor(1);

    // Clean up sentence
    yield* sentenceGroup().opacity(0, 0.5);

    // Positional Encodings
    yield* all(
        vectorBox().y(-50, 1),
        wordLabel().y(-150, 1)
    );

    // Generate Sine Wave
    const points: [number, number][] = [];
    for (let i = -200; i <= 200; i += 10) {
        points.push([i, Math.sin(i * 0.05) * 30]);
    }
    sineWave().points(points);

    yield* all(
        sineWave().opacity(1, 1),
        positionLabel().text("Positional Encoding (Sine Wave)", 0),
        positionLabel().opacity(1, 1)
    );

    // Add Wave to Vector
    yield* all(
        sineWave().position([0, -50], 1, easeInOutCubic), // Move onto vector
        sineWave().stroke(Colors.primary, 1) // Merge color
    );

    yield* all(
        sineWave().opacity(0, 0.5),
        vectorBox().fill(Colors.primary.alpha(0.2), 0.5), // Glow to show addition
        vectorValues().text("[0.12+sin, -0.45+cos, ...]", 0.5)
    );

    yield* waitFor(2);
});


