import { render, screen } from "@testing-library/react";

import { type FullWidthSectionStoryblok } from "@/types/storyblok";

import { FullWidthSection } from "./FullWidthSection";

const lead = {
	type: "doc",
	content: [
		{ type: "paragraph", content: [{ type: "text", text: "Lead text" }] },
	],
};

const blok = {
	_uid: "section",
	component: "fullWidthSection",
	heading: "Section heading",
	showHeading: true,
	lead,
	theme: "subtle",
	content: [
		{ _uid: "c1", component: "cardGrid" },
		{ _uid: "c2", component: "promoBox" },
	],
} as unknown as FullWidthSectionStoryblok;

describe("FullWidthSection", () => {
	it("renders the heading and lead text", () => {
		render(<FullWidthSection blok={blok} />);
		expect(
			screen.getByRole("heading", { level: 2, name: "Section heading" })
		).toBeInTheDocument();
		expect(screen.getByText("Lead text")).toBeInTheDocument();
	});

	it("hides the heading and lead but still names the section when showHeading is off", () => {
		render(<FullWidthSection blok={{ ...blok, showHeading: false }} />);
		expect(screen.queryByRole("heading")).not.toBeInTheDocument();
		expect(screen.queryByText("Lead text")).not.toBeInTheDocument();
		expect(
			screen.getByRole("region", { name: "Section heading" })
		).toBeInTheDocument();
	});

	it("renders nested bloks through the StoryblokComponent", () => {
		render(<FullWidthSection blok={blok} />);
		expect(
			screen.getByTestId("storyblok-component-cardGrid")
		).toBeInTheDocument();
		expect(
			screen.getByTestId("storyblok-component-promoBox")
		).toBeInTheDocument();
	});

	it.each(["subtle", "impact", "transparent"] as const)(
		"applies the %s theme class",
		(theme) => {
			render(<FullWidthSection blok={{ ...blok, theme }} />);
			expect(screen.getByTestId("full-width-section")).toHaveClass(
				`fullWidthSection--${theme}`
			);
		}
	);

	it("renders without heading, lead or content", () => {
		const emptyBlok = {
			_uid: "section",
			component: "fullWidthSection",
			theme: "transparent",
		} as FullWidthSectionStoryblok;
		render(<FullWidthSection blok={emptyBlok} />);
		expect(screen.getByTestId("full-width-section")).toBeInTheDocument();
	});
});
