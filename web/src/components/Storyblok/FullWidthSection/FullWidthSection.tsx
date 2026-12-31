import { StoryblokComponent } from "@storyblok/react";
import classnames from "classnames";

import { StoryblokRichText } from "@/components/Storyblok/StoryblokRichText/StoryblokRichText";
import { type FullWidthSectionStoryblok } from "@/types/storyblok";
import { fieldHasValidContent } from "@/utils/storyblok";

import styles from "./FullWidthSection.module.scss";

export interface FullWidthSectionProps {
	blok: FullWidthSectionStoryblok;
}

export const FullWidthSection: React.FC<FullWidthSectionProps> = ({
	blok,
}: FullWidthSectionProps) => {
	const { heading, lead, showHeading, theme = "subtle", content } = blok;

	// showHeading is the "Show Heading and Lead" toggle in Storyblok
	const visibleHeading = showHeading && heading ? heading : null;
	const leadProcessed =
		showHeading && lead && fieldHasValidContent(lead) ? lead : null;

	return (
		<section
			className={classnames(
				styles.fullWidthSection,
				styles[`fullWidthSection--${theme}`]
			)}
			// the heading names the section even when editors choose to hide it
			aria-label={!visibleHeading && heading ? heading : undefined}
			data-testid="full-width-section"
		>
			<div className={styles.fullWidthSection__container}>
				{visibleHeading || leadProcessed ? (
					<div className={styles.fullWidthSection__intro}>
						{visibleHeading && (
							<h2 className={styles.fullWidthSection__heading}>
								{visibleHeading}
							</h2>
						)}
						{leadProcessed && (
							<StoryblokRichText
								content={leadProcessed}
								className={styles.fullWidthSection__lead}
							/>
						)}
					</div>
				) : undefined}
				{content?.map((nestedBlok) => (
					<StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} />
				))}
			</div>
		</section>
	);
};
