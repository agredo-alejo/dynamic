let logFpsInterval: ReturnType<typeof setInterval> | undefined;
let framesPerSecond = 0;
let animationFrame: number | undefined;
let then = 0;
let internFps = 300;

export interface Animation {
    animate: (callback: (deltaTime: number) => void) => void;
    callback: (deltaTime: number) => void;
}

export const animation: Animation = {
    callback: () => { },
    animate: (callback: (deltaTime: number) => void) => {
        animation.callback = callback;
    },
};

const loop = (now: number) => {
    animationFrame = requestAnimationFrame(loop);

    if (internFps <= 0) return;

    if (then === 0) {
        then = now;
    }

    const elapsed = now - then;
    const fpsInterval = 1000 / internFps;

    if (elapsed >= fpsInterval) {
        framesPerSecond++;
        then = now - (elapsed % fpsInterval);
        animation.callback(elapsed);
    }
};

export const startAnimation = () => {
    if (animationFrame !== undefined) return;
    then = 0;
    animationFrame = requestAnimationFrame(loop);
};

export const stopAnimation = () => {
    if (animationFrame === undefined) return;
    cancelAnimationFrame(animationFrame);
    animationFrame = undefined;
};

export const showFps = () => {
    if (logFpsInterval !== undefined) return;
    framesPerSecond = 0;
    logFpsInterval = setInterval(() => {
        console.log(framesPerSecond);
        framesPerSecond = 0;
    }, 1000);
};

export const hideFps = () => {
    if (logFpsInterval === undefined) return;
    clearInterval(logFpsInterval);
    logFpsInterval = undefined;
};

export const setFps = (fps: number) => {
    internFps = Math.max(Math.min(300, fps), 0);
};
