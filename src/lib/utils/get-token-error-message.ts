import {
	TOKEN_FLOW_RATE_LIMITED_MESSAGE,
	TOKEN_FLOW_UNAVAILABLE_MESSAGE,
} from "@/constants/token-flow-messages";

/** Statuses the API answers when the token itself is bad, not the server. */
const INVALID_TOKEN_STATUSES = [400, 401, 403, 404, 410];

/** The message for a failed token flow (reset password, magic link). */
export function getTokenErrorMessage(
	error: unknown,
	invalidTokenMessage: string,
): string {
	const status = (error as { response?: { status?: number } })?.response
		?.status;
	if (status === 429) return TOKEN_FLOW_RATE_LIMITED_MESSAGE;
	if (status !== undefined && INVALID_TOKEN_STATUSES.includes(status)) {
		return invalidTokenMessage;
	}
	return TOKEN_FLOW_UNAVAILABLE_MESSAGE;
}
