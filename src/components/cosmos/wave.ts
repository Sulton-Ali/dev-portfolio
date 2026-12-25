/** Length of every scene video, in seconds. */
export const LOOP_SECONDS = 12;

const TURN = (Math.PI * 2) / LOOP_SECONDS;

/**
 * The wave that also moves the sky in the scene videos. It repeats exactly
 * every loop, so the page and the sky stay together. Result is about -1 to 1.
 */
export function wave(x: number, seconds: number): number {
	return (
		0.7 * Math.sin(0.42 * x - TURN * seconds) +
		0.3 * Math.sin(0.2 * x - TURN * seconds + 1.7)
	);
}
