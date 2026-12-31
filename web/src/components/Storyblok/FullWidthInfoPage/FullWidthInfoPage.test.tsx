import { StoryblokComponent } from "@storyblok/react";
import { render, screen } from "@testing-library/react";

import { type FullWidthInfoPageStoryblok } from "@/types/storyblok";

import { FullWidthInfoPage } from "./FullWidthInfoPage";

const breadcrumbs = [{ title: "Home", path: "/" }];

const blok = {
	_uid: "page",
	component: "fullWidthInfoPage",
	metadata: [{ _uid: "meta", component: "metadata" }],
	header: [{ _uid: "header", component: "pageHeader", title: "Page title" }],
	content: [
		{ _uid: "c1", component: "nestedRichText" },
		{ _uid: "c2", component: "fullWidthSection" },
		{ _uid: "c3", component: "accordionGroup" },
	],
} as unknown as FullWidthInfoPageStoryblok;

describe("FullWidthInfoPage", () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	it("renders the metadata through the StoryblokComponent", () => {
		render(<FullWidthInfoPage blok={blok} />);
		expect(
			screen.getByTestId("storyblok-component-metadata")
		).toBeInTheDocument();
	});

	it("renders the header and passes it the breadcrumbs", () => {
		render(<FullWidthInfoPage blok={blok} breadcrumbs={breadcrumbs} />);
		expect(
			screen.getByTestId("storyblok-component-pageHeader")
		).toHaveTextContent("Page title");
		expect(StoryblokComponent).toHaveBeenCalledWith(
			expect.objectContaining({ blok: blok.header?.[0], breadcrumbs }),
			expect.anything()
		);
	});

	it("renders every content blok, in order, inside the content area", () => {
		render(<FullWidthInfoPage blok={blok} pageType="fullWidthInfoPage" />);
		expect(
			screen.getByTestId("full-width-info-page-content")
		).toHaveTextContent("nestedRichTextfullWidthSectionaccordionGroup");
		expect(StoryblokComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				blok: blok.content?.[0],
				pageType: "fullWidthInfoPage",
			}),
			expect.anything()
		);
	});

	it("does not render a section nav or in-page nav column", () => {
		render(<FullWidthInfoPage blok={blok} />);
		expect(
			screen.queryByTestId("info-page-nav-wrapper")
		).not.toBeInTheDocument();
		expect(screen.queryByTestId("section-nav")).not.toBeInTheDocument();
	});

	it("handles missing metadata, header and content", () => {
		const emptyBlok = {
			_uid: "page",
			component: "fullWidthInfoPage",
		} as FullWidthInfoPageStoryblok;
		render(<FullWidthInfoPage blok={emptyBlok} />);
		expect(
			screen.getByTestId("full-width-info-page-content")
		).toBeEmptyDOMElement();
	});
});
