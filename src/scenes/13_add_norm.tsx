import { makeThemedScene } from '../utils';
/*
SCENE 13: Add & Norm
DURATION: ~60s
WORD COUNT: ~150 words

[00:00] After the Attention layer, we have two critical steps: Add and Norm.
[00:05] First, we add the original input to the output of the attention layer.
[00:10] This is a 'Residual Connection'.
[00:13] It allows gradients to flow through the network easily,
[00:17] solving the vanishing gradient problem we saw earlier.
[00:21] Then, we normalize the data.
[00:24] Layer Normalization ensures the numbers stay within a healthy range,
[00:29] making training stable and fast.
[00:33] This block—Attention, Add, Norm—is repeated many times in the Transformer.
*/

import { makeScene2D, Circle, Rect, Line, Txt, Layout, Latex } from '@motion-canvas/2d';
import { all, delay, sequence, createRef, useDuration, easeInOutCubic, waitFor } from '@motion-canvas/core';
import { Colors, TextStyles } from '../styles';

export default makeThemedScene(function* (view) {
    const inputRect = createRef<Rect>();
    const attnRect = createRef<Rect>();
    const addCircle = createRef<Circle>();
    const normRect = createRef<Rect>();
    const outputRect = createRef<Rect>();

    const residualLine = createRef<Line>();
    const mainLine = createRef<Line>();

    view.add(
        <Layout>
            <Txt
                text="Add & Norm"
                y={-400}
                {...TextStyles.h1}
            />

            {/* Flow Diagram */}
            <Layout y={50}>
                {/* Input */}
                <Rect
                    ref={inputRect}
                    y={200}
                    width={120}
                    height={60}
                    fill={Colors.surfaceLight}
                    stroke={Colors.text}
                    lineWidth={2}
                    radius={5}
                >
                    <Txt text="Input" fill={Colors.text} {...TextStyles.body} />
                </Rect>

                {/* Attention */}
                <Rect
                    ref={attnRect}
                    y={50}
                    width={200}
                    height={80}
                    fill={Colors.primary}
                    radius={10}
                >
                    <Txt text="Attention" fill={Colors.surface} {...TextStyles.h2} />
                </Rect>

                {/* Add */}
                <Circle
                    ref={addCircle}
                    y={-100}
                    size={60}
                    fill={Colors.secondary}
                >
                    <Txt text="+" fill={Colors.surface} {...TextStyles.h1} />
                </Circle>

                {/* Norm */}
                <Rect
                    ref={normRect}
                    y={-250}
                    width={200}
                    height={80}
                    fill={Colors.tertiary}
                    radius={10}
                >
                    <Txt text="LayerNorm" fill={Colors.surface} {...TextStyles.h2} />
                </Rect>

                {/* Output */}
                <Rect
                    ref={outputRect}
                    y={-400}
                    width={120}
                    height={60}
                    fill={Colors.surfaceLight}
                    stroke={Colors.text}
                    lineWidth={2}
                    radius={5}
                    opacity={0}
                >
                    <Txt text="Output" fill={Colors.text} {...TextStyles.body} />
                </Rect>

                {/* Connections */}
                <Line
                    ref={mainLine}
                    points={[[0, 200], [0, 50], [0, -100], [0, -250], [0, -400]]}
                    stroke={Colors.textDim}
                    lineWidth={4}
                    endArrow
                    arrowSize={15}
                    zIndex={-1}
                />

                {/* Residual Connection */}
                <Line
                    ref={residualLine}
                    points={[[60, 200], [150, 200], [150, -100], [30, -100]]}
                    stroke={Colors.secondary}
                    lineWidth={4}
                    endArrow
                    arrowSize={15}
                    radius={20}
                    opacity={0}
                />
            </Layout>

        </Layout>
    );

    // Intro
    yield* waitFor(1);

    // Show Flow
    yield* sequence(0.5,
        inputRect().y(200, 0), // Ensure pos
        attnRect().scale(1.1, 0.2).to(1, 0.2),
        addCircle().scale(1.1, 0.2).to(1, 0.2),
        normRect().scale(1.1, 0.2).to(1, 0.2)
    );

    yield* waitFor(0.5);

    // Show Residual
    yield* residualLine().opacity(1, 1);

    // Visualize Gradient Flow (Pulse along residual)
    const pulse = createRef<Circle>();
    view.add(
        <Circle
            ref={pulse}
            size={20}
            fill={Colors.text}
            opacity={0}
        />
    );

    yield* pulse().opacity(1, 0);
    yield* pulse().position([60, 200], 0);
    // Animate along path... manual approximation for now or use followPath if available (not standard in basic 2d)
    // We'll just move it linearly through points
    yield* sequence(0.2,
        pulse().position([150, 200], 0.5),
        pulse().position([150, -100], 0.5),
        pulse().position([30, -100], 0.5),
        pulse().opacity(0, 0.2)
    );

    yield* waitFor(1);

    // Normalization
    // Show distribution curve flattening?
    // Or just pulse the Norm box
    yield* normRect().fill(Colors.tertiary.brighten(0.5), 0.5).to(Colors.tertiary, 0.5);
    yield* outputRect().opacity(1, 0.5);

    yield* waitFor(2);
});


