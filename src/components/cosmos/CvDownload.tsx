import { useEffect, useState } from "react";
import { profile, type ResumeLanguage } from "#/content";
import { cn } from "#/lib/utils";

const LANGUAGES: { id: ResumeLanguage; label: string; name: string }[] = [
	{ id: "en", label: "EN", name: "English" },
	{ id: "ru", label: "RU", name: "Russian" },
];

// One button for the CV. It starts with the visitor's browser language.
export function CvDownload() {
	const [language, setLanguage] = useState<ResumeLanguage>("en");

	useEffect(() => {
		if (navigator.language.toLowerCase().startsWith("ru")) setLanguage("ru");
	}, []);

	return (
		<div
			data-drift
			className="flex items-center gap-1 rounded-full bg-foreground p-1 text-background"
		>
			<a
				href={profile.resumes[language]}
				download
				className="cosmos-focus whitespace-nowrap rounded-full pr-2.5 pl-5 font-semibold leading-11 hover:opacity-80"
			>
				Download CV
			</a>
			{LANGUAGES.map(({ id, label, name }) => (
				<button
					key={id}
					type="button"
					onClick={() => setLanguage(id)}
					aria-pressed={language === id}
					aria-label={`CV in ${name}`}
					className={cn(
						"cosmos-focus h-11 min-w-11 cursor-pointer rounded-full font-semibold text-[15px]",
						language === id && "bg-surface-raised text-foreground",
					)}
				>
					{label}
				</button>
			))}
		</div>
	);
}
