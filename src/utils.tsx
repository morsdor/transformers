import { makeScene2D, Rect, View2D } from '@motion-canvas/2d';
import { ThreadGenerator } from '@motion-canvas/core';
import { Colors } from './styles';

export function makeThemedScene(runner: (view: View2D) => ThreadGenerator) {
    return makeScene2D(function* (view) {
        view.add(
            <Rect
                width={1920}
                height={1080}
                fill={Colors.background}
            />
        );
        yield* runner(view);
    });
}
