import { createFileRoute } from "@tanstack/react-router";
import { CosmosExperience } from "#/components/cosmos";
import { Container, Heading, Section } from "#/components/primitives";
import { ExperienceItem, GlassCard } from "#/components/shared";
import { experience } from "#/content";
import { seo } from "#/lib/seo";
import { useTheme } from "#/theme/ThemeProvider";

export const Route = createFileRoute("/experience")({
	head: () =>
		seo({
			title: "Experience",
			description:
				"Where Sultonali Jalolov has worked: IQUAR Technologies Lab, Unicon-Soft, Davr Bank, Digital Transport Center and Anorbank.",
			path: "/experience",
		}),
	component: ExperiencePage,
});

function ExperiencePage() {
	const { theme } = useTheme();
	if (theme === "cosmos") return <CosmosExperience />;

	return (
		<Container className="py-8 sm:py-12">
			<Section>
				<Heading level={1}>Experience</Heading>
				<GlassCard className="mt-6 flex flex-col gap-8 p-6">
					{experience.map((item) => (
						<ExperienceItem key={`${item.company}-${item.start}`} item={item} />
					))}
				</GlassCard>
			</Section>
		</Container>
	);
}
