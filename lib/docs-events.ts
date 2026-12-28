/** The page list and the search are opened from several places but exist once, in the docs layout. */
export const OPEN_PAGES = "docs:pages";
export const OPEN_SEARCH = "docs:search";

export const openDocs = (event: typeof OPEN_PAGES | typeof OPEN_SEARCH) => window.dispatchEvent(new Event(event));
