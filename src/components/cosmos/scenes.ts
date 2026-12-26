// Every scene is a real space photo with one moving object in front of it.
// The photos are CC BY 4.0: the credit text must stay as written and visible.
export interface PhotoCredit {
	title: string;
	url: string;
	credit: string;
}

interface GalaxyLayers {
	dust: string;
	disc: string;
	arms: string;
}

export interface Scene {
	/** Base name of the video and poster files in public/cosmos/scenes. */
	id: string;
	photo: PhotoCredit;
	/** Horizontal point of the video that phones keep in the middle. */
	focus?: string;
	/** A real galaxy photo cut into layers and turned in 3D by CSS. */
	galaxy?: { layers: GalaxyLayers; photo: PhotoCredit };
}

const webb = (id: string, title: string, credit: string): PhotoCredit => ({
	title,
	url: `https://esawebb.org/images/${id}/`,
	credit,
});

const galaxy = (name: string): GalaxyLayers => ({
	dust: `/cosmos/scenes/${name}-dust.webp`,
	disc: `/cosmos/scenes/${name}-disc.webp`,
	arms: `/cosmos/scenes/${name}-arms.webp`,
});

const PLAIN = "NASA, ESA, CSA, and STScI";
const NGC_346 = webb(
	"weic2301a",
	"Webb Inspects NGC 346",
	"NASA, ESA, CSA, STScI, A. Pagan (STScI)",
);

const SCENES = {
	"black-hole": {
		id: "black-hole",
		photo: webb("weic2209a", "Webb's First Deep Field", PLAIN),
	},
	"ocean-planet": {
		id: "ocean-planet",
		photo: webb("weic2205b", "“Cosmic Cliffs” in Carina", PLAIN),
	},
	"ice-planet": {
		id: "ice-planet",
		photo: webb(
			"weic2316a",
			"Rho Ophiuchi cloud complex",
			"NASA, ESA, CSA, STScI, K. Pontoppidan (STScI), A. Pagan (STScI)",
		),
	},
	"ringed-planet": {
		id: "ringed-planet",
		photo: webb("weic2205a", "Cosmic Cliffs in the Carina Nebula", PLAIN),
	},
	comet: {
		id: "comet",
		focus: "65%",
		photo: webb(
			"potm2601a",
			"A celebrity cluster in the spotlight",
			"ESA/Webb, NASA & CSA, C. Willott (National Research Council Canada), R. Tripodi (INAF - Astronomical Observatory of Rome)",
		),
	},
	"lava-planet": {
		id: "lava-planet",
		photo: webb(
			"weic2411a",
			"Horsehead Nebula",
			"ESA/Webb, NASA, CSA, K. Misselt (University of Arizona) and A. Abergel (IAS/University Paris-Saclay, CNRS)",
		),
	},
	"round-galaxy": {
		id: "galaxy-sky",
		photo: NGC_346,
		galaxy: {
			layers: galaxy("ngc628"),
			photo: webb(
				"weic2403c",
				"NGC 628",
				"NASA, ESA, CSA, STScI, J. Lee (STScI), T. Williams (Oxford), PHANGS Team",
			),
		},
	},
	"spiral-galaxy": {
		id: "galaxy-sky",
		photo: NGC_346,
		galaxy: {
			layers: galaxy("ngc1566"),
			photo: webb(
				"weic2403j",
				"NGC 1566",
				"NASA, ESA, CSA, STScI, J. Lee (STScI), T. Williams (Oxford), R. Chandar (UToledo), D. Calzetti (UMass), PHANGS Team",
			),
		},
	},
	"ring-galaxy": {
		id: "galaxy-sky",
		photo: NGC_346,
		galaxy: {
			layers: galaxy("ngc1512"),
			photo: webb(
				"weic2403i",
				"NGC 1512",
				"NASA, ESA, CSA, STScI, J. Lee (STScI), T. Williams (Oxford), PHANGS Team",
			),
		},
	},
	star: {
		id: "star",
		focus: "88%",
		photo: webb(
			"pillarsofcreation_composite",
			"Pillars of Creation",
			"NASA, ESA, CSA, STScI, J. DePasquale (STScI), A. Pagan (STScI), A. M. Koekemoer (STScI)",
		),
	},
	quasar: {
		id: "quasar",
		focus: "86%",
		photo: webb("weic2212a", "Tarantula Nebula", PLAIN),
	},
} satisfies Record<string, Scene>;

export type SceneName = keyof typeof SCENES;

export function getScene(name: SceneName): Scene {
	return SCENES[name];
}

/** The scene that a page opens with. */
export function sceneForPath(pathname: string): SceneName {
	switch (pathname.replace(/\/+$/, "")) {
		case "/experience":
			return EXPERIENCE_SCENES[0];
		case "/work":
			return PROJECT_SCENES[0];
		case "/about":
			return "star";
		case "/contact":
			return "quasar";
		default:
			return "black-hole";
	}
}

/** One world per workplace, in the order of content/experience.ts. */
export const EXPERIENCE_SCENES = [
	"ocean-planet",
	"ice-planet",
	"ringed-planet",
	"comet",
	"lava-planet",
] as const satisfies readonly SceneName[];

/** One galaxy per project, in the order of content/projects.ts. */
export const PROJECT_SCENES = [
	"round-galaxy",
	"spiral-galaxy",
	"ring-galaxy",
] as const satisfies readonly SceneName[];
