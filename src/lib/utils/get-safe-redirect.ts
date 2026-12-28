/** Only same-site destinations: the value comes from the URL, so anyone can craft it. */
export function getSafeRedirect(
	redirect: string | null,
	fallback: string,
): string {
	if (!redirect?.startsWith("/")) return fallback;
	const url = new URL(redirect, window.location.origin);
	if (url.origin !== window.location.origin) return fallback;
	return `${url.pathname}${url.search}${url.hash}`;
}
