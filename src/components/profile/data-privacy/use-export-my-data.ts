import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { usersRepository } from "@/features/users";

export function useExportMyData() {
	return useMutation({
		mutationFn: () => usersRepository.exportMyData(),
		onSuccess: (data) => {
			const blob = new Blob([JSON.stringify(data, null, 2)], {
				type: "application/json",
			});
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = "meus-dados.json";
			link.click();
			URL.revokeObjectURL(url);
		},
		onError: (error: { response?: { status?: number } }) => {
			toast.error(
				error.response?.status === 429
					? "Você já exportou há pouco. Aguarde 1 hora e tente de novo."
					: "Não foi possível exportar seus dados. Tente novamente.",
			);
		},
	});
}
