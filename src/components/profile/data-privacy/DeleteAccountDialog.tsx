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
						Nome, e-mail, CPF, telefone, data de nascimento e gênero saem do
						cadastro da conta, a foto deixa de aparecer e você perde o acesso.
						Prontuários, registros de atendimento, dados de perfil e arquivos
						enviados não são apagados automaticamente. Para pedir a exclusão
						deles, use o contato da Política de Privacidade; alguns são mantidos
						pelos prazos legais. Se você tem uma assinatura, peça o cancelamento
						antes. Essa ação não pode ser desfeita.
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
