import { createFileRoute } from "@tanstack/react-router";
import { CosmosAbout } from "#/components/cosmos";
import {
	buttonClasses,
	Container,
	Heading,
	Link,
	Section,
	Text,
} from "#/components/primitives";
import { ExperienceItem, GlassCard, SkillList } from "#/components/shared";
import { SkillListTerminal } from "#/components/terminal";
import { experience, profile, skills } from "#/content";
import { seo } from "#/lib/seo";
import { useTheme } from "#/theme/ThemeProvider";

export const Route = createFileRoute("/about")({
	head: () =>
		seo({
			title: "About",
			description:
				"About Sultonali Jalolov — 5+ years of full-stack work across banking, government and enterprise software (IQUAR Technologies Lab, Unicon-Soft, Davr Bank, Digital Transport Center, Anorbank).",
			path: "/about",
		}),
	component: AboutPage,
});

function AboutPage() {
	const { theme } = useTheme();
	if (theme === "cosmos") return <CosmosAbout />;

	return (
		<Container className="py-8 sm:py-12">
			<Section>
				<Heading level={1}>About</Heading>
				<div className="mt-6 flex max-w-[65ch] flex-col gap-4">
					{profile.bio.map((paragraph) => (
						<Text key={paragraph} variant="muted">
							{paragraph}
						</Text>
					))}
				</div>
			</Section>

			<Section className="pt-0">
				<Heading level={2}>Experience</Heading>
				<GlassCard className="mt-6 p-6">
					<div className="flex flex-col gap-8">
						{experience.map((item) => (
							<ExperienceItem
								key={`${item.company}-${item.start}`}
								item={item}
							/>
						))}
					</div>
				</GlassCard>
			</Section>

			<Section className="pt-0">
				<Heading level={2}>Skills</Heading>
				{theme === "terminal" ? (
					<SkillListTerminal groups={skills} className="mt-6" />
				) : (
					<GlassCard className="mt-6 p-6">
						<SkillList groups={skills} />
					</GlassCard>
				)}
			</Section>

			<Section className="pt-0">
				<Text variant="muted">Interested in working together?</Text>
				<Link
					to="/contact"
					className={buttonClasses({ variant: "primary", className: "mt-4" })}
				>
					Let&apos;s work together
				</Link>
			</Section>
		</Container>
	);
}
