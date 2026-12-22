import type { ConversationResponse } from "@/lib/schemas/messaging/message.schema";

export interface ConversationListProps {
	conversations: ConversationResponse[];
	selectedId: string | null;
	onSelect: (id: string) => void;
}
