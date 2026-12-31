import { StoryblokComponent } from "@storyblok/react";

import { type Breadcrumb } from "@/types/Breadcrumb";
import { type FullWidthInfoPageStoryblok } from "@/types/storyblok";

import styles from "./FullWidthInfoPage.module.scss";

export interface FullWidthInfoPageBlokProps {
	blok: FullWidthInfoPageStoryblok;
	breadcrumbs?: Breadcrumb[];
	pageType?: string;
}

export const FullWidthInfoPage = ({
	blok,
	breadcrumbs,
	pageType,
}: FullWidthInfoPageBlokProps): React.ReactElement => {
	return (
		<div className={styles.fullWidthInfoPage}>
			{blok.metadata?.map((nestedBlok) => (
				<StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} />
			))}
			{blok.header?.map((nestedBlok) => (
				<StoryblokComponent
					blok={nestedBlok}
					key={nestedBlok._uid}
					breadcrumbs={breadcrumbs}
				/>
			))}
			<div
				className={styles.fullWidthInfoPage__content}
				data-testid="full-width-info-page-content"
			>
				{blok.content?.map((nestedBlok) => (
					<StoryblokComponent
						blok={nestedBlok}
						key={nestedBlok._uid}
						pageType={pageType}
					/>
				))}
			</div>
		</div>
	);
};
