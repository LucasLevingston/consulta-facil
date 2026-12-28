/** The message the API sent with an error answer, or the fallback. */
export function getApiErrorMessage(error: unknown, fallback: string): string {
	const message = (error as { response?: { data?: { message?: unknown } } })
		?.response?.data?.message;
	return typeof message === "string" && message ? message : fallback;
}
