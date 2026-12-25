import { createFileRoute } from "@tanstack/react-router";
import { CosmosProjects } from "#/components/cosmos";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/work")({
	head: () =>
		seo({
			title: "Projects",
			description:
				"Selected projects by Sultonali Jalolov — scalable CRM panels built with React and TypeScript.",
			path: "/work",
		}),
	component: CosmosProjects,
});
