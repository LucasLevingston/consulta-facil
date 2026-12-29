/** Only same-site destinations: the value comes from the URL, so anyone can craft it. */
export function getSafeRedirect(
	redirect: string | null,
	fallback: string,
): string {
	if (!redirect?.startsWith("/")) return fallback;
	const url = new URL(redirect, window.location.origin);
	// Normalizing "/..//host" leaves "//host", which the browser reads as another site.
	if (url.origin !== window.location.origin || url.pathname.startsWith("//")) {
		return fallback;
	}
	return `${url.pathname}${url.search}${url.hash}`;
}
