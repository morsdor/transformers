import { makeThemedScene } from '../utils';
/*
SCENE 6: Queries, Keys, and Values
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] Now we arrive at the heart of the Transformer: Self-Attention.
[00:05] How does the model decide which words to focus on?
[00:09] It uses three vectors for each word: a Query, a Key, and a Value.
[00:15] Think of it like searching for a book in a library.
[00:19] The Query is what you're looking for. 'Books about felines'.
[00:24] The Key is the label on the book spine. 'Category: Animals'.
[00:29] The Value is the content of the book itself.
[00:33] To find the right book, we compare the Query with the Keys.
[00:38] If they match, we take the Value.
[00:41] In the Transformer, every word creates a Query to ask for information,
[00:46] a Key to advertise what it holds,
[00:49] and a Value to be passed along.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const word = createRef<Txt>();
    const qVec = createRef<Rect>();
    const kVec = createRef<Rect>();
    const vVec = createRef<Rect>();

    const libraryGroup = createRef<Layout>();
    const book = createRef<Rect>();
    const bookLabel = createRef<Txt>();
    const bookContent = createRef<Rect>();

    view.add(
        <Layout>
            <Txt
                text="Self-Attention: Q, K, V"
                y={-400}
                {...TextStyles.h1}
            />

            {/* Word Splitting Animation */}
            <Txt
                ref={word}
                text="Cat"
                y={0}
                {...TextStyles.h2}
                fill={Colors.text}
            />

            <Rect
                ref={qVec}
                x={-200}
                y={150}
                width={120}
                height={60}
                fill={Colors.primary}
                radius={10}
                opacity={0}
            >
                <Txt text="Query" fill={Colors.surface} {...TextStyles.body} />
            </Rect>

            <Rect
                ref={kVec}
                x={0}
                y={150}
                width={120}
                height={60}
                fill={Colors.secondary}
                radius={10}
                opacity={0}
            >
                <Txt text="Key" fill={Colors.surface} {...TextStyles.body} />
            </Rect>

            <Rect
                ref={vVec}
                x={200}
                y={150}
                width={120}
                height={60}
                fill={Colors.tertiary}
                radius={10}
                opacity={0}
            >
                <Txt text="Value" fill={Colors.surface} {...TextStyles.body} />
            </Rect>

            {/* Library Metaphor */}
            <Layout ref={libraryGroup} y={100} opacity={0}>
                {/* The Book */}
                <Rect
                    ref={book}
                    width={200}
                    height={300}
                    fill={Colors.surfaceLight}
                    stroke={Colors.textDim}
                    lineWidth={4}
                    radius={5}
                >
                    {/* Spine Label (Key) */}
                    <Rect
                        y={-120}
                        width={180}
                        height={40}
                        fill={Colors.secondary}
                        radius={5}
                    >
                        <Txt ref={bookLabel} text="Key: Animals" fontSize={20} fill={Colors.surface} fontFamily={TextStyles.fontFamily} />
                    </Rect>

                    {/* Content (Value) */}
                    <Rect
                        ref={bookContent}
                        y={20}
                        width={160}
                        height={180}
                        fill={Colors.tertiary.alpha(0.5)}
                        radius={5}
                    >
                        <Txt text="Value: Content" fontSize={20} fill={Colors.surface} fontFamily={TextStyles.fontFamily} />
                    </Rect>
                </Rect>

                {/* The Searcher (Query) */}
                <Rect
                    x={-350}
                    width={250}
                    height={80}
                    fill={Colors.primary}
                    radius={10}
                >
                    <Txt text="Query: Felines?" fontSize={24} fill={Colors.surface} fontFamily={TextStyles.fontFamily} />
                </Rect>
            </Layout>

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Split Word
    yield* all(
        word().y(-100, 1),
        qVec().opacity(1, 0.5),
        kVec().opacity(1, 0.5),
        vVec().opacity(1, 0.5),
        qVec().position([-200, 50], 1, easeInOutCubic),
        kVec().position([0, 50], 1, easeInOutCubic),
        vVec().position([200, 50], 1, easeInOutCubic)
    );

    yield* waitFor(1);

    // Transition to Library Metaphor
    yield* all(
        word().opacity(0, 0.5),
        qVec().opacity(0, 0.5),
        kVec().opacity(0, 0.5),
        vVec().opacity(0, 0.5),
        libraryGroup().opacity(1, 1)
    );

    // Query Matching Key
    const searcher = libraryGroup().children()[1] as Rect;

    yield* searcher.position([-150, 0], 1, easeInOutCubic); // Move closer

    // Highlight Match
    yield* all(
        searcher.fill(Colors.primary.brighten(0.5), 0.5),
        (bookLabel().parent() as Rect).fill(Colors.secondary.brighten(0.5), 0.5)
    );

    yield* waitFor(0.5);

    // Extract Value
    yield* all(
        bookContent().scale(1.2, 0.5),
        bookContent().fill(Colors.tertiary, 0.5)
    );

    yield* waitFor(1);

    // Reset to Abstract
    yield* all(
        libraryGroup().opacity(0, 0.5),
        word().opacity(1, 0.5),
        qVec().opacity(1, 0.5),
        kVec().opacity(1, 0.5),
        vVec().opacity(1, 0.5)
    );

    // Final summary animation
    yield* sequence(0.2,
        qVec().scale(1.2, 0.2).to(1, 0.2),
        kVec().scale(1.2, 0.2).to(1, 0.2),
        vVec().scale(1.2, 0.2).to(1, 0.2)
    );

    yield* waitFor(2);
});


