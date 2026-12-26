import { ChevronLeft, ChevronRight } from "lucide-react";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { useScene } from "#/components/cosmos/CosmosShell";
import type { SceneName } from "#/components/cosmos/scenes";
import { cn } from "#/lib/utils";

export interface Slide {
	id: string;
	scene: SceneName;
	content: ReactNode;
}

type SlideDeckProps = {
	label: string;
	slides: readonly Slide[];
	/** Keeps the title and buttons still when one slide has a lot of text. */
	tall?: boolean;
};

/** How far a finger must move sideways to change the slide. */
const SWIPE_PX = 60;

const buttonClass =
	"cosmos-focus grid size-13 cursor-pointer place-items-center rounded-full transition-opacity hover:opacity-80";

// Full-screen slides: each one brings its own background scene. Every slide is
// in the server HTML, so search engines can read all of them.
export function SlideDeck({ label, slides, tall }: SlideDeckProps) {
	const [index, setIndex] = useState(0);
	const touchStart = useRef<{ x: number; y: number } | null>(null);
	const count = slides.length;
	const current = slides[index] ?? slides[0];
	const move = useCallback(
		(step: number) => setIndex((i) => (i + step + count) % count),
		[count],
	);
	useScene(current.scene);

	useEffect(() => {
		function onKeyDown(event: KeyboardEvent) {
			if (event.altKey || event.ctrlKey || event.metaKey) return;
			if (event.key === "ArrowRight") move(1);
			if (event.key === "ArrowLeft") move(-1);
		}
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [move]);

	return (
		<section
			aria-label={label}
			aria-roledescription="carousel"
			onTouchStart={({ touches }) => {
				const touch = touches[0];
				touchStart.current = { x: touch.clientX, y: touch.clientY };
			}}
			onTouchEnd={({ changedTouches }) => {
				const touch = changedTouches[0];
				if (!touchStart.current) return;
				const x = touch.clientX - touchStart.current.x;
				const y = touch.clientY - touchStart.current.y;
				touchStart.current = null;
				if (Math.abs(x) > SWIPE_PX && Math.abs(x) > Math.abs(y) * 2) {
					move(x < 0 ? 1 : -1);
				}
			}}
		>
			<div
				className={cn(
					"max-w-[500px]",
					tall ? "md:min-h-[480px]" : "md:min-h-[390px]",
				)}
			>
				{slides.map((slide, i) => (
					<article
						key={slide.id}
						hidden={i !== index}
						className="cosmos-slide flex-col gap-3 not-[[hidden]]:flex"
					>
						{slide.content}
					</article>
				))}
			</div>
			<div className="mt-5 flex items-center gap-3.5">
				<button
					type="button"
					onClick={() => move(-1)}
					aria-label="Previous"
					className={`${buttonClass} border-[1.5px] border-foreground bg-surface`}
				>
					<ChevronLeft size={22} aria-hidden="true" />
				</button>
				<button
					type="button"
					onClick={() => move(1)}
					aria-label="Next"
					className={`${buttonClass} bg-accent text-accent-foreground`}
				>
					<ChevronRight size={22} aria-hidden="true" />
				</button>
				<span aria-live="polite" className="tabular-nums">
					{index + 1} of {count}
				</span>
			</div>
		</section>
	);
}
