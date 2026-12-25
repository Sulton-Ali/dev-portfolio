import type { Profile } from "#/content/types";

export const profile: Profile = {
	name: "Sultonali Jalolov",
	shortName: "Sultonali",
	role: "Software Engineer",
	tagline:
		"I build web applications end to end for banking, government and enterprise teams, with a focus on performance and clean architecture.",
	intro:
		"Software engineer from Tashkent. I build software for banks, public services and businesses, from the interface to the server.",
	bio: [
		"I am a software engineer with almost six years of commercial experience in banking, government and enterprise software.",
		"I've shipped scalable CRM panels that helped teams work more productively, applying TypeScript best practices, code-splitting, lazy loading, and Feature-Sliced Design.",
		"On the server I work with Node.js, NestJS, Java and Spring. I have also led development teams, planned architecture, reviewed code and mentored developers.",
	],
	location: "Tashkent, Uzbekistan",
	timezone: "Asia/Tashkent",
	// TODO (Sultonali): add public/avatar.jpg, then set avatarUrl: "/avatar.jpg".
	email: "jssalijalol@gmail.com",
	resumeUrl: "/cv/sultonali-jalolov-cv-en.pdf",
	resumes: {
		en: "/cv/sultonali-jalolov-cv-en.pdf",
		ru: "/cv/sultonali-jalolov-cv-ru.pdf",
	},
	availability: "open",
	yearsCommercial: 5,
	yearsProgramming: 6, // TODO: confirm — estimated from studies + first commercial work
};
