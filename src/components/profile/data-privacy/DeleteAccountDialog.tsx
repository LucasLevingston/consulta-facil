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
					Excluir minha conta
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Excluir sua conta?</AlertDialogTitle>
					<AlertDialogDescription>
						Os dados de identificação da conta (nome, e-mail, CPF, telefone e
						foto) serão removidos e você perderá o acesso. Prontuários e
						registros de atendimento podem ser mantidos pelos prazos legais. Se
						você tem uma assinatura, peça o cancelamento antes. Essa ação não
						pode ser desfeita.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancelar</AlertDialogCancel>
					<AlertDialogAction onClick={() => mutate()}>
						Confirmar exclusão
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
