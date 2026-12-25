import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SlideDeck } from "#/components/cosmos/SlideDeck";
import {
	EXPERIENCE_SCENES,
	getScene,
	PROJECT_SCENES,
	type SceneName,
	sceneForPath,
} from "#/components/cosmos/scenes";
import { hasGlyphs, layoutTitle } from "#/components/cosmos/title-layout";
import { LOOP_SECONDS, wave } from "#/components/cosmos/wave";
import { experience, profile, projects } from "#/content";

afterEach(cleanup);

const inPublic = (path: string) => existsSync(resolve(`public${path}`));

const PAGE_SCENES = ["/", "/experience", "/work", "/about", "/contact"].map(
	sceneForPath,
);

describe("scenes", () => {
	const names = new Set<SceneName>([
		...PAGE_SCENES,
		...EXPERIENCE_SCENES,
		...PROJECT_SCENES,
	]);

	it.each([...names])("%s has its files and a photo credit", (name) => {
		const { id, photo, galaxy } = getScene(name);
		for (const end of [".jpg", ".mp4", "-small.mp4"]) {
			expect(inPublic(`/cosmos/scenes/${id}${end}`), id + end).toBe(true);
		}
		for (const layer of Object.values(galaxy?.layers ?? {})) {
			expect(inPublic(layer), layer).toBe(true);
		}
		for (const { credit, url } of [photo, galaxy?.photo ?? photo]) {
			expect(credit).toMatch(/NASA/);
			expect(url).toMatch(/^https:\/\/esawebb\.org\/images\//);
		}
	});

	it("gives every workplace and project its own object", () => {
		expect(new Set(EXPERIENCE_SCENES).size).toBe(experience.length);
		expect(new Set(PROJECT_SCENES).size).toBe(projects.length);
	});
});

describe("3D titles", () => {
	it("has a letter model for every title on the site", () => {
		const titles = ["Experience", "Projects", "About", "Contact"];
		for (const word of [...profile.name.split(" "), ...titles]) {
			expect(hasGlyphs(word), word).toBe(true);
		}
	});

	it("places letters from left to right and lines from top to bottom", () => {
		const { letters, height } = layoutTitle(["Pro", "a"]);
		const [p, r, o, a] = letters;
		expect(letters).toHaveLength(4);
		expect(p.left).toBeLessThan(r.left);
		expect(r.left).toBeLessThan(o.left);
		expect(a.top).toBeGreaterThan(o.top);
		expect(height).toBeCloseTo(2.02);
	});
});

describe("wave", () => {
	it("repeats exactly when the video starts again", () => {
		for (const x of [-10, 0, 3.7]) {
			expect(wave(x, LOOP_SECONDS)).toBeCloseTo(wave(x, 0), 10);
		}
	});
});

describe("SlideDeck", () => {
	it("moves with the buttons and arrow keys, and goes round", () => {
		render(
			<SlideDeck
				label="Test"
				slides={[
					{ id: "a", scene: "comet", content: <p>First</p> },
					{ id: "b", scene: "star", content: <p>Second</p> },
				]}
			/>,
		);
		const isShown = (text: string) =>
			!screen.getByText(text).closest("article")?.hidden;
		expect(isShown("First")).toBe(true);
		fireEvent.click(screen.getByRole("button", { name: "Next" }));
		expect([isShown("First"), isShown("Second")]).toEqual([false, true]);
		fireEvent.keyDown(window, { key: "ArrowRight" });
		expect(isShown("First")).toBe(true);
		fireEvent.keyDown(window, { key: "ArrowLeft" });
		expect(isShown("Second")).toBe(true);

		const deck = screen.getByRole("region", { name: "Test" });
		const at = (clientX: number, clientY: number) => [{ clientX, clientY }];
		fireEvent.touchStart(deck, { touches: at(200, 100) });
		fireEvent.touchEnd(deck, { changedTouches: at(190, 300) });
		expect(isShown("Second")).toBe(true);
		fireEvent.touchStart(deck, { touches: at(200, 100) });
		fireEvent.touchEnd(deck, { changedTouches: at(80, 110) });
		expect(isShown("First")).toBe(true);
	});
});
