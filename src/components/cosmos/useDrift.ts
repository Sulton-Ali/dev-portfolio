import { type RefObject, useEffect } from "react";
import { LOOP_SECONDS, wave } from "#/components/cosmos/wave";

const VIDEO_WIDTH = 1280;
const VIDEO_HEIGHT = 800;
/** Pixels of the video that make one unit of the wave. */
const WAVE_UNIT = 56;

// Lets every [data-drift] element inside `root` float on the same wave as the
// sky. The menu becomes still while the pointer or keyboard focus is on it.
export function useDrift(root: RefObject<HTMLElement | null>, active: boolean) {
	useEffect(() => {
		const element = root.current;
		if (!element || !active) return;

		const header = element.querySelector("header");
		let request = 0;
		let calm = 0;

		const drift = (item: HTMLElement, seconds: number, amplitude: number) => {
			const { innerWidth, innerHeight } = window;
			const scale = Math.max(
				innerWidth / VIDEO_WIDTH,
				innerHeight / VIDEO_HEIGHT,
			);
			const box = item.getBoundingClientRect();
			const middle = box.left + box.width / 2;
			const height = (x: number) =>
				wave((x - innerWidth / 2) / (WAVE_UNIT * scale), seconds) * amplitude;
			const slope = (height(middle + 40) - height(middle - 40)) / 80;
			const tilt = Math.atan(slope) * (item.offsetWidth > 160 ? 0.35 : 1);
			item.style.transform = `translateY(${(-height(middle)).toFixed(2)}px) rotate(${(-tilt).toFixed(4)}rad)`;
		};

		const frame = (now: number) => {
			request = requestAnimationFrame(frame);
			const video = element.querySelector<HTMLVideoElement>(
				"video[data-current]",
			);
			const seconds =
				video && !video.paused
					? video.currentTime
					: (now / 1000) % LOOP_SECONDS;
			const held = header?.matches(":hover, :focus-within") ? 1 : 0;
			calm += (held - calm) * 0.12;
			const size = window.innerWidth < 768 ? 6 : 12;
			for (const item of element.querySelectorAll<HTMLElement>(
				"[data-drift]",
			)) {
				const soft = item.dataset.drift === "soft";
				drift(item, seconds, soft ? size * 0.4 : size * (1 - calm));
			}
		};
		request = requestAnimationFrame(frame);

		return () => {
			cancelAnimationFrame(request);
			for (const item of element.querySelectorAll<HTMLElement>(
				"[data-drift]",
			)) {
				item.style.transform = "";
			}
		};
	}, [root, active]);
}
