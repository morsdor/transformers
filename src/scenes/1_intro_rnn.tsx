import { makeThemedScene } from '../utils';
/*
SCENE 1: Intro & RNN Limitations
DURATION: ~60s
WORD COUNT: ~160 words

[00:00] Welcome to this deep dive into the Transformer architecture.
[00:05] Before we understand why Transformers revolutionized AI, we must understand what came before: Recurrent Neural Networks, or RNNs.
[00:12] For years, RNNs were the standard for processing sequential data like text.
[00:17] Imagine reading a sentence one word at a time.
[00:20] The RNN processes the first word, 'The', and updates its hidden state—its memory.
[00:26] Then it takes the next word, 'cat', combined with the previous memory, to update itself again.
[00:32] This sequential nature is its fundamental flaw.
[00:36] By the time it reaches the end of a long paragraph, the information from the beginning has faded away.
[00:42] This is the 'vanishing gradient' problem. The network forgets.
[00:46] Furthermore, because it must process step-by-step, we cannot parallelize training.
[00:51] We have to wait for step T-1 to finish before starting step T.
[00:55] We needed a better way. We needed a mechanism that could look at the entire sequence at once.
[00:59] We needed... Attention.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const rnnBox = createRef<Rect>();
    const hiddenState = createRef<Circle>();
    const inputLabel = createRef<Txt>();
    const memoryLabel = createRef<Txt>();
    const sequenceContainer = createRef<Layout>();

    const words = ["The", "quick", "brown", "fox", "jumps", "over", "the", "lazy", "dog"];
    const wordRefs: Txt[] = [];

    view.add(
        <Layout>
            <Txt
                text="Recurrent Neural Networks (RNN)"
                y={-400}
                {...TextStyles.h1}
            />

            {/* Sequence of words at the bottom */}
            <Layout ref={sequenceContainer} y={300} gap={40} layout>
                {words.map((word, i) => (
                    <Txt
                        key={i.toString()}
                        ref={el => wordRefs[i] = el}
                        text={word}
                        {...TextStyles.body}
                        opacity={0}
                    />
                ))}
            </Layout>

            {/* The RNN Unit */}
            <Rect
                ref={rnnBox}
                width={300}
                height={300}
                stroke={Colors.primary}
                lineWidth={4}
                radius={20}
                fill={Colors.surface}
            >
                <Txt
                    text="RNN Cell"
                    y={-120}
                    {...TextStyles.body}
                    fill={Colors.primary}
                />
                <Circle
                    ref={hiddenState}
                    size={120}
                    fill={Colors.surfaceLight}
                    stroke={Colors.secondary}
                    lineWidth={0} // Starts invisible
                >
                    <Txt
                        ref={memoryLabel}
                        text="h"
                        {...TextStyles.h2}
                        fill={Colors.secondary}
                        opacity={0}
                    />
                </Circle>
            </Rect>

            <Txt
                ref={inputLabel}
                text=""
                y={200}
                {...TextStyles.h2}
                fill={Colors.text}
            />
        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Show sequence
    yield* sequence(0.1, ...wordRefs.map(w => w.opacity(1, 0.5)));
    yield* waitFor(1);

    // Process first word
    const firstWord = wordRefs[0];
    const firstWordPos = firstWord.position();

    yield* inputLabel().text(words[0], 0);
    yield* inputLabel().position(firstWord.parent().position().add(firstWord.position()), 0);

    // Move "The" into the box
    yield* all(
        inputLabel().position(rnnBox().position().add([0, 100]), 1, easeInOutCubic),
        inputLabel().opacity(0, 1)
    );

    // Update hidden state
    yield* all(
        hiddenState().lineWidth(4, 0.5),
        memoryLabel().opacity(1, 0.5),
        hiddenState().fill(Colors.secondary.alpha(0.2), 0.5)
    );

    yield* waitFor(0.5);

    // Loop through a few more words
    for (let i = 1; i < 5; i++) {
        const word = wordRefs[i];

        // Reset input label for next word
        inputLabel().text(words[i]);
        inputLabel().opacity(1);
        inputLabel().position(word.parent().position().add(word.position()));

        yield* all(
            // Move word in
            inputLabel().position(rnnBox().position().add([0, 100]), 0.6, easeInOutCubic),
            inputLabel().opacity(0, 0.6),
            // Pulse hidden state to show update
            hiddenState().scale(1.2, 0.3).to(1, 0.3),
            hiddenState().fill(Colors.secondary.alpha(0.2 + (i * 0.1)), 0.6) // Get brighter/saturated
        );
    }

    // Vanishing Gradient Visualization
    // Fade out the "memory" of the first word as we process more
    yield* waitFor(1);

    // Simulate processing the rest rapidly
    for (let i = 5; i < words.length; i++) {
        const word = wordRefs[i];
        inputLabel().text(words[i]);
        inputLabel().opacity(1);
        inputLabel().position(word.parent().position().add(word.position()));

        yield* all(
            inputLabel().position(rnnBox().position().add([0, 100]), 0.2),
            inputLabel().opacity(0, 0.2),
            hiddenState().scale(1.1, 0.1).to(1, 0.1),
            // Memory of early words fades (represented by color shifting or opacity dropping)
            hiddenState().opacity(1 - (i / words.length), 0.2)
        );
    }

    yield* waitFor(1);

    // Show "Vanishing Gradient" text
    const errorText = createRef<Txt>();
    view.add(
        <Txt
            ref={errorText}
            text="Vanishing Gradient"
            y={150}
            {...TextStyles.h1}
            fill={Colors.secondary}
            opacity={0}
        />
    );

    yield* all(
        rnnBox().stroke(Colors.textDim, 1),
        rnnBox().opacity(0.5, 1),
        errorText().opacity(1, 1),
        errorText().y(0, 1)
    );

    yield* waitFor(2);
});


