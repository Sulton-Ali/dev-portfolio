import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Download, Mail } from "lucide-react";
import { useState } from "react";
import { CosmosContact } from "#/components/cosmos";
import {
	Button,
	buttonClasses,
	Container,
	Heading,
	Text,
} from "#/components/primitives";
import { AvailabilityBadge, GlassCard, SocialLinks } from "#/components/shared";
import { profile, socials } from "#/content";
import { seo } from "#/lib/seo";
import { buildVCard } from "#/lib/vcard";
import { useTheme } from "#/theme/ThemeProvider";

export const Route = createFileRoute("/contact")({
	head: () =>
		seo({
			title: "Contact",
			description:
				"Get in touch with Sultonali Jalolov — email, LinkedIn, Telegram, résumé, and a downloadable vCard.",
			path: "/contact",
		}),
	component: ContactPage,
});

function ContactPage() {
	const { theme } = useTheme();
	return theme === "cosmos" ? <CosmosContact /> : <ClassicContact />;
}

function ClassicContact() {
	const [copied, setCopied] = useState(false);

	async function handleCopyEmail() {
		await navigator.clipboard.writeText(profile.email);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}

	function handleDownloadVCard() {
		const vcard = buildVCard(profile, socials);
		const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "contact.vcf";
		a.click();
		URL.revokeObjectURL(url);
	}

	return (
		<Container className="py-8 sm:py-12">
			<Heading level={1}>Contact</Heading>
			<Text variant="muted" className="mt-4">
				Let's talk — the fastest way to reach me is email.
			</Text>

			<GlassCard className="mt-8 max-w-xl p-6 sm:p-8">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<div className="flex items-center gap-2">
						<Mail size={20} aria-hidden="true" className="text-muted" />
						<Text as="span">{profile.email}</Text>
					</div>
					<AvailabilityBadge availability={profile.availability} />
				</div>

				<div className="mt-6 flex flex-wrap items-center gap-3">
					<Button variant="secondary" onClick={handleCopyEmail}>
						{copied ? (
							<>
								<Check size={16} aria-hidden="true" />
								Copied
							</>
						) : (
							<>
								<Copy size={16} aria-hidden="true" />
								Copy email
							</>
						)}
					</Button>
					<a
						href={`mailto:${profile.email}`}
						className={buttonClasses({ variant: "outline" })}
					>
						<Mail size={16} aria-hidden="true" />
						Email me
					</a>
					<Button variant="secondary" onClick={handleDownloadVCard}>
						<Download size={16} aria-hidden="true" />
						Save contact (.vcf)
					</Button>
					<a
						href={profile.resumeUrl}
						download
						className={buttonClasses({ variant: "outline" })}
					>
						<Download size={16} aria-hidden="true" />
						Résumé
					</a>
				</div>

				<div className="mt-6 border-border border-t pt-6">
					<SocialLinks socials={socials} />
				</div>
			</GlassCard>
		</Container>
	);
}
