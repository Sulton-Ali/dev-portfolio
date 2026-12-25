import type { Experience } from "#/content/types";

// Source: the owner's current résumé (December 2026). It names technologies
// per role only for Unicon-Soft, so other roles leave `stack` empty.
export const experience: Experience[] = [
	{
		company: "IQUAR Technologies Lab",
		role: "Full-Stack Developer",
		start: "2026-10",
		end: "present",
		summary:
			"IQUAR makes a fleet management platform. Companies use it to manage cars, drivers and shifts in one place, with real-time monitoring and cost control.",
		highlights: [
			"Build and maintain the server side.",
			"Develop and support the web client.",
			"Improve performance, refactor existing code and fix defects.",
		],
		stack: [],
	},
	{
		company: "Unicon-Soft",
		role: "Senior Full-Stack Engineer",
		start: "2026-04",
		end: "2026-10",
		summary: "Built features across the client and server.",
		highlights: [
			"Implemented functionality to spec, following the agreed architecture.",
			"Refactored existing code to make it easier to maintain.",
		],
		stack: ["Angular", "NestJS"],
	},
	{
		company: "Davr Bank",
		companyUrl: "https://davrbank.uz",
		role: "Senior Frontend Developer and Technical Lead",
		start: "2025-06",
		end: "2026-04",
		location: "Tashkent, Uzbekistan",
		summary:
			"Led the development team and the frontend architecture of the bank's web applications.",
		highlights: [
			"Designed the architecture of the web applications.",
			"Managed the development team and reviewed other developers' code.",
			"Turned business tasks into clear technical requirements.",
			"Built features, improved performance and fixed defects.",
		],
		stack: [],
	},
	{
		company: "Digital Transport Center",
		companyUrl: "https://dtransport.uz",
		role: "Chief Specialist",
		start: "2023-12",
		end: "2025-06",
		location: "Tashkent, Uzbekistan",
		summary:
			"Built and evolved software for government digital-transport services.",
		highlights: [
			"Managed the development team.",
			"Developed and maintained the client side of web applications.",
			"Tested databases and the server side of web applications.",
			"Turned requirements into technical tasks for developers.",
		],
		stack: [],
	},
	{
		company: "Anorbank",
		companyUrl: "https://www.anorbank.uz",
		role: "Chief Specialist, IT Department",
		start: "2021-02",
		end: "2023-12",
		location: "Tashkent, Uzbekistan",
		summary: "Developed and maintained frontend projects for a digital bank.",
		highlights: [],
		stack: [],
	},
];
