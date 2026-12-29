import type { Mail } from "./mail.types";

/** First link of the plain-text body, exactly as the recipient would click it. */
export function linkIn(mail: Mail): string {
	const link = mail.text.match(/https?:\/\/\S+/)?.[0];
	if (!link) throw new Error(`e-mail "${mail.subject}" sem link`);
	return link;
}
