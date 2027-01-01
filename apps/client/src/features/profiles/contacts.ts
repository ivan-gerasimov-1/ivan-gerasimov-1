const EMAIL = "ivan@gerasimov.dev";
const LINKEDIN = "https://linkedin.com/in/ivan-gerasimov";
const GITHUB = "https://github.com/ivan-gerasimov-1";
const TELEGRAM = "IvanGerasimow";

export function profileContacts(labels: {
	email?: string;
	linkedin: string;
	github: string;
	telegram: string;
}) {
	return {
		email: { to: EMAIL, label: EMAIL },
		socialLinks: {
			linkedin: { link: LINKEDIN, label: labels.linkedin },
			github: { link: GITHUB, label: labels.github },
		},
		links: ["https://gerasimov.dev", LINKEDIN, GITHUB].map((url) => ({
			url,
			title: url.replace("https://", ""),
		})),
		contacts: [
			{ label: labels.email ?? "Email", contact: EMAIL, url: "mailto:" + EMAIL },
			{ label: labels.telegram, contact: "@" + TELEGRAM, url: "https://t.me/" + TELEGRAM },
		],
	};
}
