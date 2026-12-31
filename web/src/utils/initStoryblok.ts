import {
	apiPlugin,
	SbReactComponentsMap,
	storyblokInit,
} from "@storyblok/react";

import { BasicCardGrid } from "@/components/Storyblok/BasicCardGrid/BasicCardGrid";
import { Blockquote } from "@/components/Storyblok/Blockquote/Blockquote";
import { CardGridRow } from "@/components/Storyblok/CardGridRow/CardGridRow";
import { CardGridSection } from "@/components/Storyblok/CardGridSection/CardGridSection";
import { CardList } from "@/components/Storyblok/CardList/CardList";
import { CardListSection } from "@/components/Storyblok/CardListSection/CardListSection";
import { CategoryLandingPage } from "@/components/Storyblok/CategoryLandingPage/CategoryLandingPage";
import { CategoryNavigation } from "@/components/Storyblok/CategoryNavigation/CategoryNavigation";
import { ClientFormEmbed } from "@/components/Storyblok/FormEmbed/ClientFormEmbed";
import { FormPage } from "@/components/Storyblok/FormPage/FormPage";
import { FullWidthInfoPage } from "@/components/Storyblok/FullWidthInfoPage/FullWidthInfoPage";
import { FullWidthSection } from "@/components/Storyblok/FullWidthSection/FullWidthSection";
import { Homepage } from "@/components/Storyblok/Homepage/Homepage";
import { HomepageHero } from "@/components/Storyblok/Homepage/HomepageHero/HomepageHero";
import { InfoPage } from "@/components/Storyblok/InfoPage/InfoPage";
import { Metadata } from "@/components/Storyblok/Metadata/Metadata";
import { NestedRichText } from "@/components/Storyblok/NestedRichText/NestedRichText";
import { PromoBox } from "@/components/Storyblok/PromoBox/PromoBox";
import { Spotlight } from "@/components/Storyblok/Spotlight/Spotlight";
import { StoryblokAccordion } from "@/components/Storyblok/StoryblokAccordion/StoryblokAccordion";
import { StoryblokAccordionGroup } from "@/components/Storyblok/StoryblokAccordionGroup/StoryblokAccordionGroup";
import { StoryblokActionBannerDefault } from "@/components/Storyblok/StoryblokActionBanner/StoryblokActionBannerDefault";
import { StoryblokActionBannerFullWidth } from "@/components/Storyblok/StoryblokActionBanner/StoryblokActionBannerFullWidth";
import { StoryblokBlogPost } from "@/components/Storyblok/StoryblokBlogPost/StoryblokBlogPost";
import { StoryblokButtonLink } from "@/components/Storyblok/StoryblokButtonLink/StoryblokButtonLink";
import { StoryblokCalloutCard } from "@/components/Storyblok/StoryblokCalloutCard/StoryblokCalloutCard";
import { StoryblokHero } from "@/components/Storyblok/StoryblokHero/StoryblokHero";
import { StoryblokIframe } from "@/components/Storyblok/StoryblokIframe/StoryblokIframe";
import { StoryblokImageRichText } from "@/components/Storyblok/StoryblokImageRichText/StoryblokImageRichText";
import { ClientInfogramEmbed } from "@/components/Storyblok/StoryblokInfogramEmbed/ClientInfogramEmbed";
import { StoryblokNewsArticle } from "@/components/Storyblok/StoryblokNewsArticle/StoryblokNewsArticle";
import { StoryblokOrderedList } from "@/components/Storyblok/StoryblokOrderedList/StoryblokOrderedList";
import { StoryblokPageHeader } from "@/components/Storyblok/StoryblokPageHeader/StoryblokPageHeader";
import { StoryblokPanel } from "@/components/Storyblok/StoryblokPanel/StoryblokPanel";
import { StoryblokRelatedLink } from "@/components/Storyblok/StoryblokRelatedLink/StoryblokRelatedLink";
import { StoryblokRelatedNewsLink } from "@/components/Storyblok/StoryblokRelatedNewsLink/StoryblokRelatedNewsLink";
import { StoryblokRichTextTable } from "@/components/Storyblok/StoryblokRichTextTable/StoryblokRichTextTable";
import { StoryblokTable } from "@/components/Storyblok/StoryblokTable/StoryblokTable";
import { StoryblokTestimonialFullWidth } from "@/components/Storyblok/StoryblokTestimonialFullWidth/StoryblokTestimonialFullWidth";
import { StoryblokTestimonialGridItem } from "@/components/Storyblok/StoryblokTestimonialGridItem/StoryblokTestimonialGridItem";
import { ClientTracEmbed } from "@/components/Storyblok/StoryblokTracEmbed/ClientTracEmbed";
import { StoryblokTracPage } from "@/components/Storyblok/StoryblokTracPage/StoryblokTracPage";
import { StoryblokYoutubeEmbed } from "@/components/Storyblok/StoryblokYoutubeEmbed/StoryblokYoutubeEmbed";
import { publicRuntimeConfig } from "@/config";
import { logger } from "@/logger";

//TODO: consider a mix of static imports for common components and dynamic imports for lesser used components
const commonComponents = {
	accordion: StoryblokAccordion,
	accordionGroup: StoryblokAccordionGroup,
	actionBannerDefault: StoryblokActionBannerDefault,
	buttonLink: StoryblokButtonLink,
	cardGrid: BasicCardGrid,
	cardGridRowBasic: CardGridRow,
	cardList: CardList,
	hero: StoryblokHero,
	iframe: StoryblokIframe,
	metadata: Metadata,
	nestedRichText: NestedRichText,
	pageHeader: StoryblokPageHeader,
	quote: Blockquote,
	youtubeEmbed: StoryblokYoutubeEmbed,
};

const articleComponents = {
	newsArticle: StoryblokNewsArticle,
	relatedLink: StoryblokRelatedLink,
	relatedNewsLink: StoryblokRelatedNewsLink,
};

const blogComponents = {
	blogPost: StoryblokBlogPost,
};

const categoryLandingPageComponents = {
	actionBanner: StoryblokActionBannerFullWidth,
	calloutCard: StoryblokCalloutCard,
	calloutCardWithImage: StoryblokCalloutCard,
	cardGridSection: CardGridSection,
	cardListSection: CardListSection,
	categoryLandingPage: CategoryLandingPage,
	promoBox: PromoBox,
	testimonialFullWidth: StoryblokTestimonialFullWidth,
	testimonialGridItem: StoryblokTestimonialGridItem,
};

const categoryNavigationPageComponents = {
	categoryNavigation: CategoryNavigation,
};

// TODO make homepage component names consistent with common component names
const homepageComponents = {
	homepage: Homepage,
	homepageHero: HomepageHero,
	promobox: PromoBox,
	spotlight: Spotlight,
	storyblokActionBannerFullWidth: StoryblokActionBannerFullWidth,
	storyblokHero: StoryblokHero,
};

const infoPageComponents = {
	cardGridRowCallout: CardGridRow,
	cardGridRowCalloutWithImage: CardGridRow,
	imageRichText: StoryblokImageRichText,
	infogramEmbed: ClientInfogramEmbed,
	infoPage: InfoPage,
	nestedTable: StoryblokTable,
	orderedList: StoryblokOrderedList,
	panel: StoryblokPanel,
	richTextTable: StoryblokRichTextTable,
	tracEmbed: ClientTracEmbed,
};

// every other blok the full width info page allows is already registered above
const fullWidthInfoPageComponents = {
	fullWidthInfoPage: FullWidthInfoPage,
	fullWidthSection: FullWidthSection,
};

const formPageComponents = {
	formEmbed: ClientFormEmbed,
	formPage: FormPage,
	panel: StoryblokPanel,
};

const tracPageComponents = {
	tracPage: StoryblokTracPage,
	tracEmbed: ClientTracEmbed,
	panel: StoryblokPanel,
};

export const allComponents: SbReactComponentsMap = {
	...commonComponents,
	...articleComponents,
	...blogComponents,
	...categoryLandingPageComponents,
	...categoryNavigationPageComponents,
	...homepageComponents,
	...infoPageComponents,
	...fullWidthInfoPageComponents,
	...formPageComponents,
	...tracPageComponents,
};

// Init connection to Storyblok
export const initStoryblok = (): void => {
	const accessToken = publicRuntimeConfig.storyblok.accessToken;
	const endpoint = publicRuntimeConfig.storyblok.ocelotEndpoint;
	const usingOcelotCache = !!endpoint;

	try {
		logger.info(
			`start initStoryblok with accessToken: ${accessToken} and endpoint: ${endpoint}`
		);

		logger.info(`initStoryblok usingOcelotCache: ${usingOcelotCache}`);

		storyblokInit({
			accessToken,
			use: [apiPlugin],
			components: allComponents,
			apiOptions: {
				cache: {
					clear: usingOcelotCache ? "manual" : "auto",
					type: usingOcelotCache ? "none" : "memory",
				},
				endpoint,
			},
		});
	} catch (error) {
		logger.error(
			{
				ocelotEndpoint: endpoint,
				usingOcelotCache,
				error,
			},
			`Error initialising Storyblok: ${error}`
		);
		new Error("Error initialising Storyblok", { cause: error });
	}
	logger.info("end initStoryblok");
};
