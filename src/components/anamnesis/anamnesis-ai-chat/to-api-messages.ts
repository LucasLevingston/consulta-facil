import type { AnamnesisMessage } from "@/lib/types/ai";

/** A API recebe só papel e texto; o id é usado apenas na tela. */
export function toApiMessages(msgs: AnamnesisMessage[]): AnamnesisMessage[] {
	return msgs.map(({ role, content }) => ({ role, content }));
}
