import React from "react";
import { useTheme } from "@/App/Context/ThemeContext";
import { useTranslation } from "react-i18next";
import styles from "./ThemeSwitcher.module.scss";

const ThemeSwitcher: React.FC = () => {
	const { theme, toggleTheme } = useTheme();
	const { t } = useTranslation();

	return (
		<div className={styles["ThemeSwitcher"]}>
			<button
				className={styles["ThemeSwitcher-button"]}
				onClick={toggleTheme}
				aria-label={t("theme.switch")}
				title={t("theme.switch")}
			>
				<div className={styles["ThemeSwitcher-icon"]}>
					{theme === "light" ? (
						// Moon icon for dark mode
						<svg
							width='20'
							height='20'
							viewBox='0 0 24 24'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'
						>
							<path
								d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'
								stroke='currentColor'
								strokeWidth='2'
								strokeLinecap='round'
								strokeLinejoin='round'
							/>
						</svg>
					) : (
						// Sun icon for light mode
						<svg
							width='20'
							height='20'
							viewBox='0 0 24 24'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'
						>
							<circle
								cx='12'
								cy='12'
								r='5'
								stroke='currentColor'
								strokeWidth='2'
							/>
							<path
								d='M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42'
								stroke='currentColor'
								strokeWidth='2'
								strokeLinecap='round'
							/>
						</svg>
					)}
				</div>
				<span className={styles["ThemeSwitcher-text"]}>
					{theme === "light" ? t("theme.dark") : t("theme.light")}
				</span>
			</button>
		</div>
	);
};

export default ThemeSwitcher;
