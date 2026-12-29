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
						Sua conta será encerrada e você perderá o acesso. Nome, e-mail, CPF,
						telefone, data de nascimento e gênero saem do cadastro da conta, e a
						foto deixa de aparecer. Os registros são mantidos, incluindo
						documentos, dados de saúde, mensagens e endereço. Se você tem uma
						assinatura, peça o cancelamento antes. Essa ação não pode ser
						desfeita.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancelar</AlertDialogCancel>
					<AlertDialogAction onClick={() => mutate()}>
						Confirmar encerramento
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
