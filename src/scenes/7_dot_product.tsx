import { makeThemedScene } from '../utils';
/*
SCENE 7: The Dot Product
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] But how do we compare a Query and a Key mathematically?
[00:04] We use the Dot Product.
[00:07] The Dot Product is a simple operation that tells us how similar two vectors are.
[00:13] If the Query and Key point in the same direction, the dot product is large.
[00:19] If they are unrelated, it's near zero.
[00:23] We calculate this score for every pair of words.
[00:27] This gives us a raw similarity score,
[00:30] telling us how much each word should 'attend' to every other word.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const vectorA = createRef<Line>();
    const vectorB = createRef<Line>();
    const scoreLabel = createRef<Txt>();
    const formula = createRef<Latex>();

    view.add(
        <Layout>
            <Txt
                text="The Dot Product"
                y={-400}
                {...TextStyles.h1}
            />

            {/* Vectors */}
            <Line
                ref={vectorA}
                points={[[0, 0], [200, 0]]}
                stroke={Colors.primary}
                lineWidth={8}
                endArrow
                arrowSize={20}
            />

            <Line
                ref={vectorB}
                points={[[0, 0], [200, 0]]}
                stroke={Colors.secondary}
                lineWidth={8}
                endArrow
                arrowSize={20}
            />

            {/* Score */}
            <Txt
                ref={scoreLabel}
                text="Score: 1.0"
                y={200}
                {...TextStyles.h2}
                fill={Colors.text}
            />

            <Latex
                ref={formula}
                tex="{\color{white} Q \cdot K = |Q||K|\cos(\theta)}"
                y={300}
                width={400}
                opacity={0}
            />

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Rotate B to show similarity
    // 90 degrees (Perpendicular)
    yield* all(
        vectorB().rotation(-90, 1, easeInOutCubic),
        scoreLabel().text("Score: 0.0", 1)
    );

    yield* waitFor(0.5);

    // 180 degrees (Opposite)
    yield* all(
        vectorB().rotation(-180, 1, easeInOutCubic),
        scoreLabel().text("Score: -1.0", 1)
    );

    yield* waitFor(0.5);

    // 45 degrees (Similar)
    yield* all(
        vectorB().rotation(-45, 1, easeInOutCubic),
        scoreLabel().text("Score: 0.7", 1)
    );

    yield* waitFor(0.5);

    // 0 degrees (Identical)
    yield* all(
        vectorB().rotation(0, 1, easeInOutCubic),
        scoreLabel().text("Score: 1.0", 1)
    );

    yield* waitFor(1);

    // Show Formula
    yield* formula().opacity(1, 1);

    // Multiple Keys Visualization
    yield* all(
        vectorA().opacity(0, 0.5),
        vectorB().opacity(0, 0.5),
        scoreLabel().opacity(0, 0.5),
        formula().opacity(0, 0.5)
    );

    const qVec = createRef<Line>();
    const kVecs: Line[] = [];
    const kScores: Txt[] = [];

    const multiKeyGroup = createRef<Layout>();

    view.add(
        <Layout ref={multiKeyGroup} y={0}>
            <Line
                ref={qVec}
                points={[[0, 0], [0, -150]]}
                stroke={Colors.primary}
                lineWidth={6}
                endArrow
                arrowSize={15}
                opacity={0}
            />
            <Txt text="Q" position={[20, -100]} fill={Colors.primary} {...TextStyles.body} opacity={0} />

            {[-60, -20, 20, 60].map((angle, i) => (
                <>
                    <Line
                        key={`k-${i}`}
                        ref={el => kVecs[i] = el}
                        points={[[0, 0], [0, -150]]}
                        rotation={angle}
                        stroke={Colors.secondary}
                        lineWidth={4}
                        endArrow
                        arrowSize={15}
                        opacity={0}
                    />
                    <Txt
                        key={`s-${i}`}
                        ref={el => kScores[i] = el}
                        text="0.0"
                        position={[Math.sin(angle * Math.PI / 180) * 180, -Math.cos(angle * Math.PI / 180) * 180]}
                        {...TextStyles.body}
                        fill={Colors.textDim}
                        opacity={0}
                    />
                </>
            ))}
        </Layout>
    );

    // Show Q
    yield* all(
        qVec().opacity(1, 0.5),
        (multiKeyGroup().children()[1] as Txt).opacity(1, 0.5)
    );

    // Show Ks
    yield* sequence(0.1, ...kVecs.map(k => k.opacity(1, 0.5)));

    // Scan Q across Ks
    // Actually Q is fixed, we just calculate scores
    // Let's rotate Q to point at one of them

    yield* qVec().rotation(-20, 1, easeInOutCubic);

    // Update scores
    // -60 vs -20 = 40 diff -> cos(40) ~= 0.76
    // -20 vs -20 = 0 diff -> cos(0) = 1.0
    // 20 vs -20 = 40 diff -> cos(40) ~= 0.76
    // 60 vs -20 = 80 diff -> cos(80) ~= 0.17

    yield* all(
        kScores[0].text("0.7", 0.5),
        kScores[1].text("1.0", 0.5),
        kScores[2].text("0.7", 0.5),
        kScores[3].text("0.2", 0.5),
        ...kScores.map(s => s.opacity(1, 0.5))
    );

    // Highlight the best match
    yield* all(
        kVecs[1].stroke(Colors.secondary.brighten(1), 0.5),
        kScores[1].scale(1.5, 0.5),
        kScores[1].fill(Colors.secondary, 0.5)
    );

    yield* waitFor(2);
});


