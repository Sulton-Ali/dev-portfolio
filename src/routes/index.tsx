import { createFileRoute } from "@tanstack/react-router";
import { HomeBento } from "#/components/bento";
import { CosmosHome } from "#/components/cosmos";
import { HomeSpatial } from "#/components/spatial";
import { HomeTerminal } from "#/components/terminal";
import { seo } from "#/lib/seo";
import { useTheme } from "#/theme/ThemeProvider";

export const Route = createFileRoute("/")({
	head: () => seo({ path: "/" }),
	component: Home,
});

function Home() {
	const { theme } = useTheme();
	if (theme === "cosmos") return <CosmosHome />;
	if (theme === "terminal") return <HomeTerminal />;
	if (theme === "spatial") return <HomeSpatial />;
	return <HomeBento />;
}
