import { makeThemedScene } from '../utils';
/*
SCENE 11: Multi-Head Attention
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] But why stop at one attention mechanism?
[00:04] What if we want to focus on multiple things at once?
[00:08] This is Multi-Head Attention.
[00:12] We split our Q, K, and V matrices into multiple smaller 'heads'.
[00:17] One head might focus on grammar: 'The' attending to 'Cat'.
[00:22] Another might focus on semantic relationship: 'Ate' attending to 'Mouse'.
[00:28] Another might track pronouns.
[00:32] Each head learns a different aspect of language.
[00:36] Then, we concatenate their outputs and project them back to the original size.
[00:42] It's like having multiple experts analyzing the sentence simultaneously.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const headContainer = createRef<Layout>();
    const heads: Rect[] = [];
    const beams: Line[] = [];

    const words = ["The", "Cat", "Ate", "It"];
    const wordRefs: Txt[] = [];

    view.add(
        <Layout>
            <Txt
                text="Multi-Head Attention"
                y={-400}
                {...TextStyles.h1}
            />

            <Layout y={300} gap={60}>
                {words.map((w, i) => (
                    <Txt
                        key={i.toString()}
                        ref={el => wordRefs[i] = el}
                        text={w}
                        {...TextStyles.h2}
                        fill={Colors.text}
                    />
                ))}
            </Layout>

            <Layout ref={headContainer} y={-100} gap={40}>
                {/* Head 1: Grammar (Blue) */}
                <Rect
                    ref={el => heads[0] = el}
                    width={100}
                    height={100}
                    fill={Colors.primary}
                    radius={10}
                    opacity={0}
                >
                    <Txt text="Head 1" fill={Colors.surface} {...TextStyles.body} />
                </Rect>

                {/* Head 2: Semantic (Red) */}
                <Rect
                    ref={el => heads[1] = el}
                    width={100}
                    height={100}
                    fill={Colors.secondary}
                    radius={10}
                    opacity={0}
                >
                    <Txt text="Head 2" fill={Colors.surface} {...TextStyles.body} />
                </Rect>

                {/* Head 3: Pronouns (Yellow) */}
                <Rect
                    ref={el => heads[2] = el}
                    width={100}
                    height={100}
                    fill={Colors.tertiary}
                    radius={10}
                    opacity={0}
                >
                    <Txt text="Head 3" fill={Colors.surface} {...TextStyles.body} />
                </Rect>
            </Layout>

            {/* Beams */}
            <Line
                ref={el => beams[0] = el}
                stroke={Colors.primary}
                lineWidth={4}
                endArrow
                arrowSize={15}
                opacity={0}
            />
            <Line
                ref={el => beams[1] = el}
                stroke={Colors.secondary}
                lineWidth={4}
                endArrow
                arrowSize={15}
                opacity={0}
            />
            <Line
                ref={el => beams[2] = el}
                stroke={Colors.tertiary}
                lineWidth={4}
                endArrow
                arrowSize={15}
                opacity={0}
            />

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Show Heads
    yield* sequence(0.2, ...heads.map(h => h.opacity(1, 0.5)));

    yield* waitFor(1);

    // Head 1: The -> Cat (Grammar)
    const head1Pos = heads[0].position().add(headContainer().position());
    const thePos = wordRefs[0].position().add([0, 300]); // Adjust for layout y
    const catPos = wordRefs[1].position().add([0, 300]);

    // Wait, wordRefs positions are relative to their parent layout which is at y=300
    // But layout centers children.
    // Let's get absolute positions.
    // Actually, simpler to just use layout position + relative position.

    // Animate beams
    // Head 1 looks at "The" and "Cat"
    yield* beams[0].points([head1Pos, wordRefs[0].parent().position().add(wordRefs[0].position())], 0);
    yield* beams[0].opacity(1, 0.5);
    yield* beams[0].points([head1Pos, wordRefs[1].parent().position().add(wordRefs[1].position())], 1, easeInOutCubic);

    yield* waitFor(0.5);

    // Head 2: Ate -> Mouse (Semantic) - wait, no "Mouse" in list, "It"
    // Ate -> It
    const head2Pos = heads[1].position().add(headContainer().position());
    yield* beams[1].points([head2Pos, wordRefs[2].parent().position().add(wordRefs[2].position())], 0);
    yield* beams[1].opacity(1, 0.5);
    yield* beams[1].points([head2Pos, wordRefs[3].parent().position().add(wordRefs[3].position())], 1, easeInOutCubic);

    yield* waitFor(0.5);

    // Head 3: It -> Cat (Pronoun resolution)
    const head3Pos = heads[2].position().add(headContainer().position());
    yield* beams[2].points([head3Pos, wordRefs[3].parent().position().add(wordRefs[3].position())], 0);
    yield* beams[2].opacity(1, 0.5);
    yield* beams[2].points([head3Pos, wordRefs[1].parent().position().add(wordRefs[1].position())], 1, easeInOutCubic);

    yield* waitFor(1);

    // Concatenate
    yield* all(
        ...beams.map(b => b.opacity(0, 0.5)),
        heads[0].position([0, 0], 1, easeInOutCubic),
        heads[1].position([0, 0], 1, easeInOutCubic),
        heads[2].position([0, 0], 1, easeInOutCubic),
        heads[0].opacity(0, 1),
        heads[1].opacity(0, 1),
        heads[2].opacity(0, 1)
    );

    // Show Combined Head
    const combinedHead = createRef<Rect>();
    view.add(
        <Rect
            ref={combinedHead}
            y={-100}
            width={300}
            height={100}
            fill={Colors.surfaceLight}
            stroke={Colors.text}
            lineWidth={4}
            radius={10}
            opacity={0}
        >
            <Txt text="Concatenated Output" fill={Colors.text} {...TextStyles.h2} />
        </Rect>
    );

    yield* combinedHead().opacity(1, 0.5);

    yield* waitFor(2);
});


