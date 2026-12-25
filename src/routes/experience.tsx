import { createFileRoute } from "@tanstack/react-router";
import { CosmosExperience } from "#/components/cosmos";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/experience")({
	head: () =>
		seo({
			title: "Experience",
			description:
				"Where Sultonali Jalolov has worked: IQUAR Technologies Lab, Unicon-Soft, Davr Bank, Digital Transport Center and Anorbank.",
			path: "/experience",
		}),
	component: CosmosExperience,
});
