import { RiLoaderLine } from "@remixicon/react";
import { cn } from "@/lib/utils/cn";

function Spinner({ className }: { className?: string }) {
	return (
		<RiLoaderLine
			role="status"
			aria-label="Carregando"
			className={cn("size-4 animate-spin", className)}
		/>
	);
}

export { Spinner };
