import { makeThemedScene } from '../utils';
/*
SCENE 10: Matrix Formulation
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] We don't actually loop through words one by one. That would be slow.
[00:05] Instead, we pack all the Query vectors into a single Matrix Q.
[00:10] All the Keys into Matrix K. And Values into Matrix V.
[00:15] The entire attention operation can be calculated in one go using matrix multiplication.
[00:21] We multiply Q by the transpose of K.
[00:25] This gives us the dot products for all pairs at once.
[00:29] Then we apply scaling and softmax to the entire matrix.
[00:34] Finally, we multiply by V.
[00:37] This is why Transformers are so fast.
[00:40] They are designed for massive parallel processing on GPUs.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const matrixQ = createRef<Rect>();
    const matrixK = createRef<Rect>();
    const matrixV = createRef<Rect>();
    const matrixScore = createRef<Rect>();
    const matrixOutput = createRef<Rect>();

    const formula = createRef<Latex>();

    view.add(
        <Layout>
            <Txt
                text="Matrix Formulation"
                y={-400}
                {...TextStyles.h1}
            />

            <Layout y={-100} gap={40} alignItems={'center'}>
                {/* Q Matrix */}
                <Rect
                    ref={matrixQ}
                    width={100}
                    height={150}
                    fill={Colors.primary}
                    radius={5}
                    opacity={0}
                >
                    <Txt text="Q" fill={Colors.surface} {...TextStyles.h2} />
                </Rect>

                <Txt text="x" {...TextStyles.h2} opacity={0} />

                {/* K Matrix (Transposed) */}
                <Rect
                    ref={matrixK}
                    width={150}
                    height={100}
                    fill={Colors.secondary}
                    radius={5}
                    opacity={0}
                >
                    <Txt text="K^T" fill={Colors.surface} {...TextStyles.h2} />
                </Rect>

                <Txt text="=" {...TextStyles.h2} opacity={0} />

                {/* Score Matrix */}
                <Rect
                    ref={matrixScore}
                    width={150}
                    height={150}
                    fill={Colors.surfaceLight}
                    stroke={Colors.textDim}
                    lineWidth={4}
                    radius={5}
                    opacity={0}
                >
                    <Txt text="Scores" fill={Colors.textDim} {...TextStyles.body} />
                </Rect>
            </Layout>

            <Layout y={150} gap={40} alignItems={'center'} opacity={0}>
                {/* Softmax Score Matrix */}
                <Rect
                    width={150}
                    height={150}
                    fill={Colors.surfaceLight}
                    stroke={Colors.textDim}
                    lineWidth={4}
                    radius={5}
                >
                    <Txt text="Softmax" fill={Colors.textDim} {...TextStyles.body} />
                </Rect>

                <Txt text="x" {...TextStyles.h2} />

                {/* V Matrix */}
                <Rect
                    ref={matrixV}
                    width={100}
                    height={150}
                    fill={Colors.tertiary}
                    radius={5}
                >
                    <Txt text="V" fill={Colors.surface} {...TextStyles.h2} />
                </Rect>

                <Txt text="=" {...TextStyles.h2} />

                {/* Output Matrix */}
                <Rect
                    ref={matrixOutput}
                    width={100}
                    height={150}
                    fill={Colors.primary}
                    radius={5}
                    opacity={0}
                >
                    <Txt text="Z" fill={Colors.surface} {...TextStyles.h2} />
                </Rect>
            </Layout>

            <Latex
                ref={formula}
                tex="{\color{white} \text{Attention}(Q, K, V) = \text{softmax}(\frac{Q K^T}{\sqrt{d_k}})V}"
                y={350}
                width={600}
                opacity={0}
            />

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Show Q and K
    yield* all(
        matrixQ().opacity(1, 0.5),
        matrixK().opacity(1, 0.5)
    );

    // Multiply
    const row1 = matrixQ().parent().children();
    yield* all(
        (row1[1] as Txt).opacity(1, 0.5), // x
        (row1[3] as Txt).opacity(1, 0.5), // =
        matrixScore().opacity(1, 0.5)
    );

    yield* waitFor(1);

    // Show second row (Softmax * V)
    const row2 = matrixV().parent();
    yield* row2.opacity(1, 0.5);

    yield* waitFor(0.5);

    // Show Output
    yield* matrixOutput().opacity(1, 0.5);

    yield* waitFor(1);

    // Show Formula
    yield* formula().opacity(1, 1);

    // Highlight Parallelism
    // Pulse the whole formula
    yield* formula().scale(1.1, 0.2).to(1, 0.2);

    yield* waitFor(2);
});


