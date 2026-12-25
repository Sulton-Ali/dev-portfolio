import { useRouterState } from "@tanstack/react-router";
import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react";
import { CvDownload } from "#/components/cosmos/CvDownload";
import { MotionProvider, useMotion } from "#/components/cosmos/motion";
import { SceneStage } from "#/components/cosmos/SceneStage";
import {
	getScene,
	type PhotoCredit,
	type SceneName,
	sceneForPath,
} from "#/components/cosmos/scenes";
import { useDrift } from "#/components/cosmos/useDrift";
import { ExternalLink, Link } from "#/components/primitives";
import { profile } from "#/content";

const LICENCE_URL = "https://creativecommons.org/licenses/by/4.0/";

const SceneContext = createContext<(scene: SceneName | null) => void>(() => {});

/** Lets a page with slides change the background scene while it is open. */
export function useScene(scene: SceneName): void {
	const show = useContext(SceneContext);
	useEffect(() => {
		show(scene);
		return () => show(null);
	}, [show, scene]);
}

function CosmosHeader() {
	const link = {
		className: "cosmos-nav-link cosmos-focus",
		"data-drift": true,
	} as const;
	return (
		<header className="relative flex flex-wrap items-center justify-between gap-x-7 gap-y-2.5 px-5 pt-4 pb-3 md:px-[4.4vw] md:pt-[2.4vw]">
			<nav
				aria-label="Main"
				className="cosmos-text-shadow flex flex-wrap gap-x-3 font-medium text-base md:gap-x-[3.2vw] md:text-lg"
			>
				<Link to="/" activeOptions={{ exact: true }} {...link}>
					Home
				</Link>
				<Link to="/experience" {...link}>
					Experience
				</Link>
				<Link to="/work" {...link}>
					Projects
				</Link>
				<Link to="/about" {...link}>
					About
				</Link>
				<Link to="/contact" {...link}>
					Contact
				</Link>
			</nav>
			<CvDownload />
		</header>
	);
}

function Credit({ label, photo }: { label: string; photo: PhotoCredit }) {
	return (
		<>
			{label}:{" "}
			<ExternalLink href={photo.url} className="cosmos-link">
				{photo.title}
			</ExternalLink>
			. Credit: {photo.credit} (
			<ExternalLink href={LICENCE_URL} className="cosmos-link">
				CC BY 4.0
			</ExternalLink>
			), modified by {profile.name}.{" "}
		</>
	);
}

function CosmosFooter({ scene }: { scene: SceneName }) {
	const { photo, galaxy } = getScene(scene);
	const { moving, toggle } = useMotion();
	return (
		<footer className="cosmos-text-shadow relative flex min-h-24 flex-wrap items-end justify-between gap-x-8 gap-y-2 px-5 pt-4 pb-5 text-muted text-sm md:px-[4.4vw]">
			<p className="max-w-[75ch]">
				<Credit label="Background photo" photo={photo} />
				{galaxy && <Credit label="Galaxy" photo={galaxy.photo} />}
			</p>
			<button
				type="button"
				onClick={toggle}
				className="cosmos-focus cosmos-link min-h-11 cursor-pointer"
			>
				{moving ? "Pause motion" : "Play motion"}
			</button>
		</footer>
	);
}

function Frame({ children }: { children: ReactNode }) {
	const root = useRef<HTMLDivElement>(null);
	const { moving } = useMotion();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [chosen, setChosen] = useState<SceneName | null>(null);
	const scene = chosen ?? sceneForPath(pathname);
	useDrift(root, moving);

	return (
		<SceneContext.Provider value={setChosen}>
			<div ref={root} className="cosmos" data-motion={moving ? "on" : "off"}>
				<SceneStage scene={scene} />
				<CosmosHeader />
				<main
					id="main"
					className="cosmos-text-shadow cosmos-main relative flex flex-1 flex-col gap-[clamp(16px,2.4vh,26px)] px-5 md:justify-center md:px-[4.4vw]"
				>
					{children}
				</main>
				<CosmosFooter scene={scene} />
			</div>
		</SceneContext.Provider>
	);
}

// Page frame of the Cosmos theme: moving sky, menu, CV button, photo credits.
export function CosmosShell({ children }: { children: ReactNode }) {
	return (
		<MotionProvider>
			<Frame>{children}</Frame>
		</MotionProvider>
	);
}
