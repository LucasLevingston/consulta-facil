import { toast } from "sonner";

/** The server rejected a message: put its text back in the input if it is empty, and say so. */
export function restoreUnsent(
	content: string,
	setInput: (update: (current: string) => string) => void,
) {
	setInput((current) => current || content);
	toast.error("A mensagem não foi enviada. O texto foi restaurado.");
}
