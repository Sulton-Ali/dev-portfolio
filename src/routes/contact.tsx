import { createFileRoute } from "@tanstack/react-router";
import { CosmosContact } from "#/components/cosmos";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/contact")({
	head: () =>
		seo({
			title: "Contact",
			description:
				"Get in touch with Sultonali Jalolov — email, LinkedIn, Telegram, résumé, and a downloadable vCard.",
			path: "/contact",
		}),
	component: CosmosContact,
});
