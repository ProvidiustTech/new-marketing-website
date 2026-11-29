/**
 * Converts a pixel offset measured in a Figma frame into a percentage of that
 * frame's size, so absolutely-positioned artwork keeps its proportions at any width.
 */
export const pct = (value: number, frame: number) => `${(value / frame) * 100}%`;

/**
 * A length relative to the width of the nearest size container
 * (an element with `container-type: inline-size`). Lets text inside a
 * Figma artboard scale together with the artwork around it.
 */
export const cq = (value: number, frame: number) => `${(value / frame) * 100}cqw`;
