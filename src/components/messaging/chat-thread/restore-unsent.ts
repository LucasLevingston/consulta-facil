import { toast } from "sonner";

/** The server rejected messages: put their texts back in the input, before anything typed since, and say so. */
export function restoreUnsent(
	contents: string[],
	setInput: (update: (current: string) => string) => void,
) {
	if (contents.length === 0) return;
	const restored = contents.join(" ");
	setInput((current) => (current ? `${restored} ${current}` : restored));
	toast.error(
		contents.length > 1
			? "As mensagens não foram enviadas. Os textos foram restaurados."
			: "A mensagem não foi enviada. O texto foi restaurado.",
	);
}
