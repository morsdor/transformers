import { makeThemedScene } from '../utils';
/*
SCENE 8: Scaling & Softmax
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] The dot products can be large numbers, especially as the vectors get longer.
[00:05] This can cause problems for the next step, making gradients vanish.
[00:10] To prevent this, we scale the scores down.
[00:14] We divide by the square root of the dimension of the Key vectors.
[00:19] Now comes the Softmax.
[00:22] We want these scores to be probabilities that sum to 1.
[00:27] Softmax pushes the high scores higher and the low scores lower.
[00:32] This sharpens the focus.
[00:35] The model can now confidently say:
[00:38] 'I am 90% sure I should attend to *this* word'.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const chart = createRef<Layout>();
    const bars: Rect[] = [];
    const labels: Txt[] = [];
    const title = createRef<Txt>();
    const formula = createRef<Latex>();

    const rawScores = [10, 2, 8, -5];
    const scaledScores = rawScores.map(s => s / 2); // Divide by 2 (sqrt(4))
    // Softmax calculation
    const expScores = scaledScores.map(s => Math.exp(s));
    const sumExp = expScores.reduce((a, b) => a + b, 0);
    const softmaxScores = expScores.map(s => s / sumExp);

    view.add(
        <Layout>
            <Txt
                ref={title}
                text="Scaling"
                y={-400}
                {...TextStyles.h1}
            />

            <Layout ref={chart} gap={40} y={100} alignItems={'end'}>
                {rawScores.map((s, i) => (
                    <Layout key={i.toString()} direction={'column'} alignItems={'center'} gap={10}>
                        <Rect
                            ref={el => bars[i] = el}
                            width={60}
                            height={Math.abs(s) * 20}
                            fill={Colors.primary}
                            radius={5}
                            offset={[0, s > 0 ? 1 : -1]} // Grow from baseline
                        />
                        <Txt
                            ref={el => labels[i] = el}
                            text={s.toFixed(1)}
                            {...TextStyles.body}
                        />
                    </Layout>
                ))}
            </Layout>

            <Line
                points={[[-300, 100], [300, 100]]}
                stroke={Colors.grid}
                lineWidth={2}
            />

            <Latex
                ref={formula}
                tex="{\color{white} \frac{Q \cdot K}{\sqrt{d_k}}}"
                y={300}
                width={200}
                opacity={0}
            />

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Show large scores
    yield* sequence(0.1, ...bars.map(b => b.opacity(1, 0.5)));

    yield* waitFor(1);

    // Scaling
    yield* formula().opacity(1, 0.5);

    yield* all(
        ...bars.map((b, i) => b.height(Math.abs(scaledScores[i]) * 20, 1, easeInOutCubic)),
        ...labels.map((l, i) => l.text(scaledScores[i].toFixed(1), 1))
    );

    yield* waitFor(1);

    // Softmax
    yield* all(
        title().text("Softmax", 0.5),
        formula().tex("{\\color{white} \\text{softmax}(\\frac{Q \\cdot K}{\\sqrt{d_k}})}", 0.5),
        formula().width(400, 0.5)
    );

    // Animate to Softmax probabilities (scale up for visibility, say * 300 pixels)
    yield* all(
        ...bars.map((b, i) => b.height(softmaxScores[i] * 300, 1, easeInOutCubic)),
        ...labels.map((l, i) => l.text(softmaxScores[i].toFixed(2), 1)),
        ...bars.map(b => b.fill(Colors.secondary, 1)) // Change color
    );

    // Highlight the winner
    const winnerIndex = 0; // 10 -> 5 -> exp(5) is huge
    yield* bars[winnerIndex].fill(Colors.tertiary, 0.5);

    yield* waitFor(2);
});


