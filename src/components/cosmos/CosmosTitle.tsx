import type { CSSProperties } from "react";
import { hasGlyphs, layoutTitle } from "#/components/cosmos/title-layout";
import { cn } from "#/lib/utils";

type CosmosTitleProps = {
	lines: readonly string[];
	size?: "home" | "page";
};

// The page heading in 3D letters. Each letter rises once, then a light keeps
// running along its edge. Text without letter models falls back to the font.
export function CosmosTitle({ lines, size = "page" }: CosmosTitleProps) {
	const text = lines.join(" ");
	if (!lines.every(hasGlyphs)) {
		return (
			<h1 className={cn("cosmos-title", `cosmos-title-${size}`)}>{text}</h1>
		);
	}
	const { letters, width, height } = layoutTitle(lines);
	return (
		<h1
			className={cn("cosmos-title", `cosmos-title-${size}`)}
			style={{ width: `${width}em`, height: `${height}em` }}
		>
			<span className="sr-only">{text}</span>
			{letters.map(({ id, glyph, left, top, order }) => (
				<span
					key={id}
					aria-hidden="true"
					data-drift="soft"
					className="absolute block"
					style={{
						left: `${left}em`,
						top: `${top}em`,
						width: `${glyph.width}em`,
						height: `${glyph.height}em`,
					}}
				>
					<span
						className="cosmos-letter"
						style={
							{
								"--rise-delay": `${(0.25 + order * 0.06).toFixed(2)}s`,
								"--light-delay": `${(-6 + order * 0.32).toFixed(2)}s`,
							} as CSSProperties
						}
					>
						<img src={glyph.image} alt="" />
						<svg viewBox={glyph.viewBox} aria-hidden="true">
							<path
								className="cosmos-light cosmos-light-glow"
								transform={glyph.matrix}
								d={glyph.outline}
								pathLength={100}
							/>
							<path
								className="cosmos-light cosmos-light-core"
								transform={glyph.matrix}
								d={glyph.outline}
								pathLength={100}
							/>
						</svg>
					</span>
				</span>
			))}
		</h1>
	);
}
