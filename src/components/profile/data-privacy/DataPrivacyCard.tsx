import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { DeleteAccountDialog } from "./DeleteAccountDialog";
import { useExportMyData } from "./use-export-my-data";

export function DataPrivacyCard() {
	const { mutate, isPending } = useExportMyData();

	return (
		<Card className="shadow-sm">
			<CardHeader className="border-b border-border/60 pb-4">
				<CardTitle className="text-base">Seus dados</CardTitle>
				<CardDescription className="text-xs">
					Direitos previstos na LGPD. Saiba mais na{" "}
					<Link href="/privacy-policy" className="underline">
						Política de Privacidade
					</Link>
					.
				</CardDescription>
			</CardHeader>
			<CardContent className="flex flex-wrap gap-3 pt-5">
				<Button variant="outline" disabled={isPending} onClick={() => mutate()}>
					Exportar meus dados
				</Button>
				<DeleteAccountDialog />
			</CardContent>
		</Card>
	);
}
