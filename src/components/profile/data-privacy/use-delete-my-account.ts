import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useLogout } from "@/components/auth/hooks/use-logout";
import { usersRepository } from "@/features/users";

export function useDeleteMyAccount() {
	const logout = useLogout();
	const router = useRouter();

	return useMutation({
		mutationFn: () => usersRepository.deleteMyAccount(),
		onSuccess: () => {
			logout();
			toast.success("Sua conta foi encerrada.");
			router.push("/");
		},
		onError: () => {
			toast.error("Não foi possível encerrar sua conta. Tente novamente.");
		},
	});
}
