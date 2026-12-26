export type ResumeLanguage = "en" | "ru";

export interface Profile {
	name: string;
	role: string;
	/** Short first-person introduction for the home page. */
	intro: string;
	bio: string[];
	location: string;
	email: string;
	/** The résumé PDF in every language it exists in. */
	resumes: Record<ResumeLanguage, string>;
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
	/** What the product does in general, one line each. */
	highlights?: string[];
	stack: string[];
	/** Part of the product that `stack` describes, for example "Backend". */
	stackLabel?: string;
	links: { label: string; url: string; kind: "repo" | "live" | "other" }[];
	images?: { src: string; alt: string }[];
	featured?: boolean;
}

export interface Social {
	platform: string;
	url: string;
	handle?: string;
	icon: string;
}
