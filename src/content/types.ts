export type ResumeLanguage = "en" | "ru";

export interface Profile {
	name: string;
	shortName?: string;
	role: string;
	tagline: string;
	/** Short first-person introduction for the home page. */
	intro: string;
	bio: string[];
	location: string;
	timezone: string;
	/** Omit until the image exists in `public/`; the avatar then shows initials. */
	avatarUrl?: string;
	email: string;
	resumeUrl: string;
	/** The same résumé in every language it exists in. */
	resumes: Record<ResumeLanguage, string>;
	availability: "available" | "open" | "unavailable";
	yearsCommercial: number;
	yearsProgramming: number;
}

export interface SkillGroup {
	category: "Frontend" | "Backend" | "DevOps" | "Tools" | string;
	items: Skill[];
}

export interface Skill {
	name: string;
	level?: "core" | "strong" | "familiar";
	icon?: string;
}

export interface Experience {
	company: string;
	companyUrl?: string;
	role: string;
	start: string;
	end: string | "present";
	location?: string;
	summary: string;
	highlights: string[];
	stack: string[];
}

export interface Project {
	slug: string;
	title: string;
	summary: string;
	description?: string[];
	role?: string;
	year?: number;
	stack: string[];
	links: { label: string; url: string; kind: "repo" | "live" | "other" }[];
	images?: { src: string; alt: string }[];
	featured?: boolean;
}

export interface Stat {
	value: string;
	label: string;
}

export interface Social {
	platform: string;
	url: string;
	handle?: string;
	icon: string;
}
