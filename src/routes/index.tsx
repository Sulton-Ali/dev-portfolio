import { createFileRoute } from "@tanstack/react-router";
import { CosmosHome } from "#/components/cosmos";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/")({
	head: () => seo({ path: "/" }),
	component: CosmosHome,
});
