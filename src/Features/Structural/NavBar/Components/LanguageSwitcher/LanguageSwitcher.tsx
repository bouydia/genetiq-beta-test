import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const LANGUAGES = [
	{ code: "en", label: "English" },
	{ code: "fr", label: "Français" },
];

const LanguageSwitcher: React.FC = () => {
	const { i18n } = useTranslation();
	const language =
		i18n.language || localStorage.getItem("app_language") || "en";
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		localStorage.setItem("app_language", language);
		document.documentElement.dir = "ltr";
		document.documentElement.lang = language;
	}, [language]);

	const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setIsLoading(true);
		i18n.changeLanguage(e.target.value).then(() => {
			setIsLoading(false);
		});
	};

	return (
		<div style={{ display: "inline-block", position: "relative" }}>
			<select
				value={language}
				onChange={handleChange}
				style={{ margin: "0 1rem", padding: "0.25rem 0.5rem", borderRadius: 4 }}
				aria-label='Select language'
				disabled={isLoading}
			>
				{LANGUAGES.map((lang) => (
					<option key={lang.code} value={lang.code}>
						{lang.label}
					</option>
				))}
			</select>
			{isLoading && <span style={{ marginLeft: 8 }}>Loading...</span>}
		</div>
	);
};

export default LanguageSwitcher;
