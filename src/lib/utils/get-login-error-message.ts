import {
	LOGIN_INVALID_CREDENTIALS_MESSAGE,
	LOGIN_RATE_LIMITED_MESSAGE,
	LOGIN_UNAVAILABLE_MESSAGE,
} from "@/constants/login-messages";

/** The message for a failed login, by the HTTP status the API answered with. */
export function getLoginErrorMessage(error: unknown): string {
	const status = (error as { response?: { status?: number } })?.response
		?.status;
	if (status === 401) return LOGIN_INVALID_CREDENTIALS_MESSAGE;
	if (status === 429) return LOGIN_RATE_LIMITED_MESSAGE;
	return LOGIN_UNAVAILABLE_MESSAGE;
}
