import type { ReactNode } from "react";
import { CosmosTitle } from "#/components/cosmos/CosmosTitle";
import { SlideDeck } from "#/components/cosmos/SlideDeck";
import { EXPERIENCE_SCENES, PROJECT_SCENES } from "#/components/cosmos/scenes";
import { ExternalLink, Link } from "#/components/primitives";
import { experience, profile, projects, skills, socials } from "#/content";
import { cn, formatDateRange } from "#/lib/utils";
import { buildVCard } from "#/lib/vcard";

const at = <T,>(list: readonly [T, ...T[]], index: number): T =>
	list[index % list.length] ?? list[0];

function SlideText(props: {
	title: ReactNode;
	meta?: string;
	text: string;
	points?: string[];
}) {
	return (
		<>
			<h2 className="font-display text-[clamp(28px,2.7vw,42px)] leading-tight">
				{props.title}
			</h2>
			{props.meta && (
				<p className="font-semibold text-accent-text">{props.meta}</p>
			)}
			<p>{props.text}</p>
			{props.points && props.points.length > 0 && (
				<ul
					className={cn(
						"list-disc pl-5",
						// A long list gets smaller text, so the slide still fits a laptop.
						props.points.length > 4
							? "space-y-1 text-base leading-snug"
							: "space-y-1.5",
					)}
				>
					{props.points.map((point) => (
						<li key={point}>{point}</li>
					))}
				</ul>
			)}
		</>
	);
}

export function CosmosHome() {
	return (
		<>
			<CosmosTitle lines={profile.name.split(" ")} size="home" />
			<p className="cosmos-in max-w-[27em] text-[clamp(18px,1.5vw,22px)]">
				{profile.intro}
			</p>
			<p className="cosmos-in">
				<Link
					to="/experience"
					className="cosmos-focus cosmos-button hover:text-accent-foreground"
				>
					See where I have worked
				</Link>
			</p>
		</>
	);
}

export function CosmosExperience() {
	return (
		<>
			<CosmosTitle lines={["Experience"]} />
			<SlideDeck
				label="Workplaces"
				slides={experience.map((job, i) => ({
					id: `${job.company}-${job.start}`,
					scene: at(EXPERIENCE_SCENES, i),
					content: (
						<SlideText
							title={
								job.companyUrl ? (
									<ExternalLink
										href={job.companyUrl}
										className="cosmos-title-link"
									>
										{job.company}
									</ExternalLink>
								) : (
									job.company
								)
							}
							meta={`${job.role}, ${formatDateRange(job.start, job.end)}`}
							text={job.summary}
							points={job.highlights}
						/>
					),
				}))}
			/>
		</>
	);
}

export function CosmosProjects() {
	return (
		<>
			<CosmosTitle lines={["Projects"]} />
			<SlideDeck
				label="Projects"
				tall
				slides={projects.map((project, i) => ({
					id: project.slug,
					scene: at(PROJECT_SCENES, i),
					content: (
						<>
							<SlideText
								title={project.title}
								meta={
									project.highlights ? project.role : project.stack.join(", ")
								}
								text={project.summary}
								points={project.highlights}
							/>
							{project.highlights && (
								<p className="text-[15px] text-muted leading-normal">
									{project.stackLabel}: {project.stack.join(", ")}
								</p>
							)}
							{project.links.length > 0 && (
								<p className="flex gap-6">
									{project.links.map((link) => (
										<ExternalLink
											key={link.url}
											href={link.url}
											className="cosmos-link"
										>
											{link.label}
										</ExternalLink>
									))}
								</p>
							)}
						</>
					),
				}))}
			/>
		</>
	);
}

export function CosmosAbout() {
	return (
		<>
			<CosmosTitle lines={["About"]} />
			<div className="cosmos-in flex max-w-[34em] flex-col gap-4 text-[clamp(17px,1.3vw,20px)]">
				{profile.bio.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
				<p>I live in {profile.location}.</p>
			</div>
			<section aria-labelledby="skills" className="cosmos-in max-w-[34em]">
				<h2 id="skills" className="font-display text-2xl">
					Skills
				</h2>
				<dl className="mt-3 flex flex-col gap-2 text-[16px]">
					{skills.map((group) => (
						<div key={group.category}>
							<dt className="font-semibold text-accent-text">
								{group.category}
							</dt>
							<dd>{group.items.map((skill) => skill.name).join(", ")}</dd>
						</div>
					))}
				</dl>
			</section>
		</>
	);
}

function downloadVCard() {
	const file = new Blob([buildVCard(profile, socials)], {
		type: "text/vcard;charset=utf-8",
	});
	const url = URL.createObjectURL(file);
	const link = document.createElement("a");
	link.href = url;
	link.download = "sultonali-jalolov.vcf";
	link.click();
	URL.revokeObjectURL(url);
}

export function CosmosContact() {
	return (
		<>
			<CosmosTitle lines={["Contact"]} />
			<p className="cosmos-in max-w-[26em] text-[clamp(18px,1.4vw,21px)]">
				Tell me what you are building, and I will write back.
			</p>
			<p className="cosmos-in">
				<a
					href={`mailto:${profile.email}`}
					className="cosmos-focus cosmos-link font-display text-[clamp(24px,2.6vw,40px)]"
				>
					{profile.email}
				</a>
			</p>
			<p className="cosmos-in flex flex-wrap gap-x-7">
				{socials
					.filter((social) => !social.url.startsWith("mailto:"))
					.map((social) => (
						<ExternalLink
							key={social.platform}
							href={social.url}
							className="cosmos-link font-medium leading-11"
						>
							{social.platform}
						</ExternalLink>
					))}
				<button
					type="button"
					onClick={downloadVCard}
					className="cosmos-focus cosmos-link cursor-pointer font-medium leading-11"
				>
					Save contact
				</button>
			</p>
		</>
	);
}

export function CosmosNotFound() {
	return (
		<>
			<CosmosTitle lines={["Page not found"]} />
			<p className="cosmos-in">
				The address may be wrong, or the page has moved.
			</p>
			<p className="cosmos-in">
				<Link
					to="/"
					className="cosmos-focus cosmos-button hover:text-accent-foreground"
				>
					Back to home
				</Link>
			</p>
		</>
	);
}
