import { Button } from "@/components/ui/button";

interface Props {
	hasMore: boolean;
	isLoading: boolean;
	onLoadOlder: () => void;
}

export function LoadOlderButton({ hasMore, isLoading, onLoadOlder }: Props) {
	if (!hasMore) return null;
	return (
		<div className="flex justify-center">
			<Button
				variant="ghost"
				size="sm"
				onClick={onLoadOlder}
				disabled={isLoading}
			>
				{isLoading ? "Carregando..." : "Carregar mensagens anteriores"}
			</Button>
		</div>
	);
}
