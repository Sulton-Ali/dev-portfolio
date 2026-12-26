// iQuaRix is described from its public website. ADPMS and AGC are internal
// products, so they have no links. The résumé gives no years or exact results.
// TODO (Sultonali): add year, measurable result and shareable links.
import type { Project } from "#/content/types";

export const projects: Project[] = [
	{
		slug: "iquarix",
		title: "iQuaRix",
		summary:
			"A fleet management platform for car businesses in Uzbekistan. Managers see every car and driver on a live map, plan shifts, control costs and get automatic alerts. I work on both the server and the web client.",
		role: "Full-Stack Developer, IQUAR Technologies Lab",
		stack: [],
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
