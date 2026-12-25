import { createFileRoute } from "@tanstack/react-router";
import { CosmosAbout } from "#/components/cosmos";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/about")({
	head: () =>
		seo({
			title: "About",
			description:
				"About Sultonali Jalolov — 5+ years of full-stack work across banking, government and enterprise software (IQUAR Technologies Lab, Unicon-Soft, Davr Bank, Digital Transport Center, Anorbank).",
			path: "/about",
		}),
	component: CosmosAbout,
});
