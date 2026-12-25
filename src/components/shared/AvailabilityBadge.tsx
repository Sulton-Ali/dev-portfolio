import { Badge } from "#/components/primitives";
import type { Profile } from "#/content";

type Availability = Profile["availability"];

const AVAILABILITY: Record<
	Availability,
	{ label: string; variant: "default" | "accent" }
> = {
	available: { label: "Available for work", variant: "accent" },
	open: { label: "Open to opportunities", variant: "accent" },
	unavailable: { label: "Not available", variant: "default" },
};

export function AvailabilityBadge({
	availability,
}: {
	availability: Availability;
}) {
	const { label, variant } = AVAILABILITY[availability];
	return <Badge variant={variant}>{label}</Badge>;
}
