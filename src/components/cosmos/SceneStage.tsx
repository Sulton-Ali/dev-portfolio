import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useMotion } from "#/components/cosmos/motion";
import {
	getScene,
	type Scene,
	type SceneName,
} from "#/components/cosmos/scenes";

const FADE_MS = 1400;

const file = (id: string, suffix: string) => `/cosmos/scenes/${id}${suffix}`;

function SceneVideo({ scene, current }: { scene: Scene; current: boolean }) {
	const { moving } = useMotion();
	const video = useRef<HTMLVideoElement>(null);

	useEffect(() => {
		const element = video.current;
		if (!element) return;
		// React does not write `muted` into server HTML, and browsers only start
		// muted videos by themselves.
		element.muted = true;
		if (moving) element.play().catch(() => {});
		else element.pause();
	}, [moving]);

	return (
		<video
			ref={video}
			data-current={current || undefined}
			className="cosmos-video"
			style={{ "--focus": scene.focus } as CSSProperties}
			poster={file(scene.id, ".jpg")}
			preload={moving ? "auto" : "none"}
			muted
			loop
			playsInline
			tabIndex={-1}
		>
			<source
				src={file(scene.id, "-small.mp4")}
				type="video/mp4"
				media="(max-width: 767px)"
			/>
			<source src={file(scene.id, ".mp4")} type="video/mp4" />
		</video>
	);
}

function Galaxy({
	layers,
}: {
	layers: NonNullable<Scene["galaxy"]>["layers"];
}) {
	return (
		<div className="cosmos-galaxy">
			<div className="cosmos-galaxy-shade" />
			<div className="cosmos-galaxy-tilt">
				<div className="cosmos-galaxy-spin">
					<img src={layers.dust} alt="" className="cosmos-galaxy-dust" />
					<img src={layers.disc} alt="" />
					<img src={layers.arms} alt="" className="cosmos-galaxy-arms" />
				</div>
			</div>
			<div className="cosmos-galaxy-core" />
		</div>
	);
}

// The full-page background. A new scene fades in over the old one, and the old
// one is removed when the fade is over.
export function SceneStage({ scene }: { scene: SceneName }) {
	const [layers, setLayers] = useState<readonly SceneName[]>([scene]);

	if (layers.at(-1) !== scene) {
		setLayers([...layers.filter((name) => name !== scene), scene]);
	}

	useEffect(() => {
		const timer = setTimeout(() => setLayers([scene]), FADE_MS);
		return () => clearTimeout(timer);
	}, [scene]);

	return (
		<div className="cosmos-stage" aria-hidden="true">
			{layers.map((name) => {
				const item = getScene(name);
				return (
					<div key={name} className="cosmos-scene">
						<SceneVideo scene={item} current={name === scene} />
						{item.galaxy && <Galaxy layers={item.galaxy.layers} />}
					</div>
				);
			})}
			<div className="cosmos-shade" />
		</div>
	);
}
