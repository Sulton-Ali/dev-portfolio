import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { experience, profile, projects, socials, stats } from "#/content";

const publicFile = (url: string) => resolve("public", url.replace(/^\//, ""));

describe("site content", () => {
	it("points only to files that exist in public/", () => {
		const urls = [
			profile.resumeUrl,
			...Object.values(profile.resumes),
			profile.avatarUrl,
			...projects.flatMap((p) => p.images?.map((image) => image.src) ?? []),
		].filter((url) => url !== undefined);
		for (const url of urls) expect(existsSync(publicFile(url)), url).toBe(true);
	});

	it("serves a real PDF for every résumé language", () => {
		for (const url of Object.values(profile.resumes)) {
			const file = readFileSync(publicFile(url));
			expect(file.subarray(0, 5).toString()).toBe("%PDF-");
		}
	});

	it("lists experience newest first, with one current job", () => {
		const starts = experience.map((item) => item.start);
		expect(starts).toEqual([...starts].sort().reverse());
		expect(experience.filter((item) => item.end === "present")).toHaveLength(1);
		for (const { start, end } of experience) {
			expect(start).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
			if (end !== "present") expect(end >= start).toBe(true);
		}
	});

	it("has unique project slugs and secure social links", () => {
		const slugs = projects.map((project) => project.slug);
		expect(new Set(slugs).size).toBe(slugs.length);
		for (const { url } of socials) expect(url).toMatch(/^(https:\/\/|mailto:)/);
	});

	it("counts the projects it shows", () => {
		expect(stats.find((s) => s.label === "projects")?.value).toBe(
			String(projects.length),
		);
	});
});
