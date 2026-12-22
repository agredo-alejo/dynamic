export interface Mouse {
    x: undefined | number
    y: undefined | number
    dragging: boolean
}

export const mouse: Mouse = {
    x: undefined,
    y: undefined,
    dragging: false,
};

let mouseDraggedCallback: () => void = () => { }

export const onMouseDrag = (callback: () => void) => {
    mouseDraggedCallback = callback
}
export const onMouseDragg = onMouseDrag
const mousemove = (event: MouseEvent) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    if (mouse.dragging) {
        mouseDraggedCallback();
    }
}
const touchmove = (event: TouchEvent) => {
    const touch = event.targetTouches[0];
    if (!touch) return;
    mouse.x = touch.clientX;
    mouse.y = touch.clientY;
    if (mouse.dragging) {
        mouseDraggedCallback();
    }
}
const mousedown = (event: MouseEvent) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    mouse.dragging = true;
}
const touchstart = (event: TouchEvent) => {
    const touch = event.targetTouches[0];
    if (!touch) return;
    mouse.x = touch.clientX;
    mouse.y = touch.clientY;
    mouse.dragging = true;
}
const stopDragging = () => {
    mouse.dragging = false;
}
export const addMouseListeners = () => {
    addEventListener('mousemove', mousemove);
    addEventListener('touchmove', touchmove);
    addEventListener('mousedown', mousedown);
    addEventListener('touchstart', touchstart);
    addEventListener('mouseup', stopDragging);
    addEventListener('touchend', stopDragging);
}
export const removeMouseListeners = () => {
    removeEventListener('mousemove', mousemove);
    removeEventListener('touchmove', touchmove);
    removeEventListener('mousedown', mousedown);
    removeEventListener('touchstart', touchstart);
    removeEventListener('mouseup', stopDragging);
    removeEventListener('touchend', stopDragging);
}
