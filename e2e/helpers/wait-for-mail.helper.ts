import { expect } from "@playwright/test";
import type { Mail } from "./mail.types";

// Test SMTP server (Mailpit): the API delivers to it, the specs read from its HTTP API.
const MAILPIT_URL = process.env.E2E_MAILPIT_URL ?? "http://localhost:8025";

/** Waits for the newest message sent to `to` whose subject matches. */
export async function waitForMail(to: string, subject: RegExp): Promise<Mail> {
	const query = encodeURIComponent(`to:${to}`);
	let id = "";
	await expect
		.poll(
			async () => {
				const found = await fetch(
					`${MAILPIT_URL}/api/v1/search?query=${query}`,
				);
				const { messages } = (await found.json()) as {
					messages: { ID: string; Subject: string }[];
				};
				id = messages.find((m) => subject.test(m.Subject))?.ID ?? "";
				return id;
			},
			{ message: `e-mail "${subject.source}" para ${to}`, timeout: 20_000 },
		)
		.not.toBe("");
	const full = await fetch(`${MAILPIT_URL}/api/v1/message/${id}`);
	const { Subject, Text } = (await full.json()) as {
		Subject: string;
		Text: string;
	};
	return { subject: Subject, text: Text };
}
