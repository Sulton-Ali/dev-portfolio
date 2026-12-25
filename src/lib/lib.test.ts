import { describe, expect, it } from "vitest";
import type { Profile } from "#/content";
import { seo } from "#/lib/seo";
import { absoluteUrl, SITE } from "#/lib/site";
import { cn, formatDateRange } from "#/lib/utils";
import { buildVCard } from "#/lib/vcard";

describe("formatDateRange", () => {
	it("formats closed and current ranges", () => {
		expect(formatDateRange("2025-06", "2026-04")).toBe("Jun 2025 – Apr 2026");
		expect(formatDateRange("2026-10", "present")).toBe("Oct 2026 – Present");
	});
});

describe("cn", () => {
	it("drops falsy values and lets the last conflicting class win", () => {
		expect(cn("p-2", false, undefined, "p-4")).toBe("p-4");
	});
});

describe("seo", () => {
	it("builds the title, canonical link and absolute image", () => {
		const { meta, links } = seo({ title: "Work", path: "/work" });
		expect(meta).toContainEqual({ title: `Work — ${SITE.name}` });
		expect(meta).toContainEqual({
			property: "og:image",
			content: absoluteUrl("/og.png"),
		});
		expect(links).toEqual([{ rel: "canonical", href: absoluteUrl("/work") }]);
	});

	it("keeps external image URLs unchanged", () => {
		const image = "https://cdn.example.com/a.png";
		expect(seo({ image }).meta).toContainEqual({
			property: "og:image",
			content: image,
		});
	});
});

describe("buildVCard", () => {
	const profile: Profile = {
		name: "Ada King Lovelace",
		role: "Engineer, Lead; R&D",
		tagline: "",
		intro: "",
		bio: [],
		location: "",
		timezone: "UTC",
		email: "ada@example.com",
		resumeUrl: "/resume.pdf",
		resumes: { en: "/resume.pdf", ru: "/resume.pdf" },
		availability: "open",
		yearsCommercial: 1,
		yearsProgramming: 1,
	};

	it("splits the name, escapes reserved characters and skips mailto links", () => {
		const lines = buildVCard(profile, [
			{ platform: "Email", url: "mailto:ada@example.com", icon: "mail" },
			{ platform: "GitHub", url: "https://github.com/ada", icon: "github" },
		]).split("\r\n");
		expect(lines).toContain("N:King Lovelace;Ada;;;");
		expect(lines).toContain("TITLE:Engineer\\, Lead\\; R&D");
		expect(lines).toContain("URL:https://github.com/ada");
		expect(lines.some((line) => line.includes("mailto:"))).toBe(false);
	});
});
