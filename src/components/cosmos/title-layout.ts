import { GLYPHS, type Glyph } from "#/components/cosmos/glyphs";

const LINE_HEIGHT = 0.97;
const FIRST_BASELINE = 0.86;
const LETTER_GAP = 0.012;

export interface PlacedGlyph {
	id: string;
	glyph: Glyph;
	left: number;
	top: number;
	/** Place in the entrance order; a new line starts slightly later. */
	order: number;
}

/** True when every letter of the text has a 3D model. */
export function hasGlyphs(text: string): boolean {
	return [...text].every((char) => char in GLYPHS);
}

/** Places the letter pictures of a title. All numbers are in em. */
export function layoutTitle(lines: readonly string[]): {
	letters: PlacedGlyph[];
	width: number;
	height: number;
} {
	const letters: PlacedGlyph[] = [];
	let width = 0;
	let order = 0;
	for (const [row, line] of lines.entries()) {
		let x = 0;
		for (const char of line) {
			const glyph = GLYPHS[char];
			if (!glyph) continue;
			letters.push({
				id: `${row}-${order}`,
				glyph,
				left: x + glyph.x,
				top: FIRST_BASELINE + row * LINE_HEIGHT - glyph.y,
				order,
			});
			x += glyph.advance + LETTER_GAP;
			order += 1;
		}
		width = Math.max(width, x);
		order += 2;
	}
	return {
		letters,
		width: width + 0.12,
		height: 1.05 + LINE_HEIGHT * (lines.length - 1),
	};
}
