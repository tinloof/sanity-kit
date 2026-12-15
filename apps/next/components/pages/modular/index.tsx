import Sections from "@/components/sections";
import type {loadPage} from "@/data/sanity";

export interface PageProps {
	data: Awaited<ReturnType<typeof loadPage>>;
}

export function Page({data}: PageProps) {
	// PAGE_QUERY matches on pathname, so its result is a union across every
	// document type that has one. Only modular pages carry sections ; and the
	// field is `sections`; `sectionsBody` is its schema type, not its name.
	const sections = data?._type === "modular.page" ? data.sections : undefined;

	return <Sections sectionsData={sections} />;
}
