import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AvailabilityBadge } from "#/components/shared/AvailabilityBadge";
import { Avatar } from "#/components/shared/Avatar";
import { ProjectCard } from "#/components/shared/ProjectCard";

afterEach(cleanup);

describe("Avatar", () => {
	it("shows initials when there is no image", () => {
		render(<Avatar name="Sultonali Jalolov" />);
		expect(screen.getByRole("img").textContent).toBe("SJ");
	});

	it("falls back to initials when the image fails to load", () => {
		render(<Avatar name="Sultonali Jalolov" src="/missing.jpg" />);
		fireEvent.error(screen.getByRole("img"));
		expect(screen.getByRole("img").textContent).toBe("SJ");
	});
});

describe("AvailabilityBadge", () => {
	it("shows the label and never stretches to fill its parent", () => {
		render(<AvailabilityBadge availability="open" />);
		const badge = screen.getByText("Open to opportunities");
		expect(badge.className).toContain("w-fit");
	});
});

describe("ProjectCard", () => {
	const project = {
		slug: "a",
		title: "Project A",
		summary: "Summary",
		stack: ["React"],
		links: [],
	};

	it("shows the year only when it is known", () => {
		const { rerender } = render(<ProjectCard project={project} />);
		expect(screen.queryByText(/^\d{4}$/)).toBeNull();
		rerender(<ProjectCard project={{ ...project, year: 2026 }} />);
		expect(screen.queryByText("2026")).not.toBeNull();
	});
});
