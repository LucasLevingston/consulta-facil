// A 404 on the professional profile means "no profile yet", which is a valid state, not a failure.
export function isNotFoundError(error: unknown): boolean {
	if (typeof error !== "object" || error === null || !("response" in error)) {
		return false;
	}
	const response = (error as { response?: { status?: number } }).response;
	return response?.status === 404;
}
