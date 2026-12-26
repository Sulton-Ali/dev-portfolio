// iQuaRix: only facts approved for the public site. Never add internal modules,
// repository links, client names or numbers. ADPMS and AGC are internal
// products, so they have no links. The résumé gives no years or exact results.
// TODO (Sultonali): add year, measurable result and shareable links.
import type { Project } from "#/content/types";

export const projects: Project[] = [
	{
		slug: "iquarix",
		title: "iQuaRix",
		summary:
			"A fleet management platform for companies in Uzbekistan. It helps them see their vehicles, organise drivers and keep daily work in one place. I work on its backend and web dashboard.",
		role: "Full-Stack Developer, since autumn 2026",
		highlights: [
			"Live map with GPS tracking, routes and control zones",
			"Driver shifts and vehicle checks",
			"Fuel and vehicle documents",
			"Mobile apps and a web dashboard",
		],
		// TODO (Sultonali): add the dashboard's stack.
		stack: [
			"TypeScript",
			"Node.js",
			"Fastify",
			"Kysely",
			"PostgreSQL",
			"ClickHouse",
			"Redis",
			"BullMQ",
			"Valhalla",
			"Docker",
		],
		stackLabel: "Backend",
		links: [{ label: "iquarix.uz", url: "https://iquarix.uz/", kind: "live" }],
	},
	{
		slug: "adpms",
		title: "ADPMS — CRM Panel",
		summary:
			"Scalable CRM panel with a performance-focused React architecture (code-splitting, lazy loading, Feature-Sliced Design) that helped teams work more productively.",
		role: "Frontend / Software Engineer",
		stack: ["React", "TypeScript", "Feature-Sliced Design"],
		links: [],
		featured: true,
	},
	{
		slug: "agc",
		title: "AGC — CRM Panel",
		summary:
			"Scalable CRM panel built with TypeScript best practices, code-splitting, lazy loading and Feature-Sliced Design.",
		role: "Frontend / Software Engineer",
		stack: ["React", "TypeScript", "Feature-Sliced Design"],
		links: [],
	},
];
