import { profile } from "#/content/profile";
import { projects } from "#/content/projects";
import type { Stat } from "#/content/types";

export const stats: Stat[] = [
	{ value: `${profile.yearsCommercial}+`, label: "yrs commercial" },
	{ value: `${profile.yearsProgramming}+`, label: "yrs programming" },
	{ value: `${projects.length}`, label: "projects" },
];
