import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useDeleteMyAccount } from "./use-delete-my-account";

export function DeleteAccountDialog() {
	const { mutate, isPending } = useDeleteMyAccount();

	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button variant="destructive" disabled={isPending}>
					Encerrar minha conta
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Encerrar sua conta?</AlertDialogTitle>
					<AlertDialogDescription>
						Sua conta será encerrada e você perderá o acesso. As sessões e a
						foto de perfil são apagadas. Se houver prontuário, ele e a
						identificação ligada a ele são guardados por no mínimo 20 anos a
						partir do último registro (Lei nº 13.787/2018). Sem registros
						clínicos, os dados de identificação da conta são anonimizados. Os
						registros são mantidos, incluindo documentos, mensagens e endereço.
						Se você tem uma assinatura, peça o cancelamento antes. Essa ação não
						pode ser desfeita.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancelar</AlertDialogCancel>
					<AlertDialogAction disabled={isPending} onClick={() => mutate()}>
						{isPending ? "Encerrando..." : "Confirmar encerramento"}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
