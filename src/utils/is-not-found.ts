/** Whether the API answered that the resource does not exist. */
export function isNotFound(error: unknown): boolean {
	return (
		(error as { response?: { status?: number } })?.response?.status === 404
	);
}
