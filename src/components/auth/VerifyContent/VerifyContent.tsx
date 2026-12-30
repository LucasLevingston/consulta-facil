"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { MAGIC_LINK_INVALID_MESSAGE } from "@/constants/token-flow-messages";
import { getTokenErrorMessage } from "@/lib/utils/get-token-error-message";
import { useMagicLinkVerify } from "./use-magic-link-verify";
import { VerifyStatusIcon } from "./VerifyStatusIcon";

export default function VerifyContent() {
	const router = useRouter();
	const params = useSearchParams();
	const token = params.get("token");
	const verify = useMagicLinkVerify();
	const attempted = useRef(false);
	const mutateAsync = verify.mutateAsync;

	useEffect(() => {
		if (attempted.current) return;
		attempted.current = true;
		if (!token) {
			// Without a token there is nothing to verify; leave the spinner for the request page.
			toast.error(MAGIC_LINK_INVALID_MESSAGE);
			router.replace("/auth/magic-link");
			return;
		}
		mutateAsync(token)
			.then(() => {
				toast.success("Login feito com sucesso!");
				router.replace("/dashboard");
			})
			.catch((error: unknown) => {
				toast.error(getTokenErrorMessage(error, MAGIC_LINK_INVALID_MESSAGE));
				router.replace("/auth/magic-link");
			});
	}, [token, mutateAsync, router]);

	const isLoading = verify.isPending || (!verify.isError && !verify.isSuccess);

	return (
		<div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
			<div className="space-y-6 text-center">
				<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
					<VerifyStatusIcon
						isLoading={isLoading}
						isSuccess={verify.isSuccess}
					/>
				</div>
				<div className="space-y-1">
					<h2 className="text-xl font-bold text-foreground">
						{isLoading
							? "Verificando link..."
							: verify.isSuccess
								? "Autenticado!"
								: "Link inválido"}
					</h2>
					<p className="text-sm text-muted-foreground">
						{isLoading
							? "Aguarde um momento..."
							: verify.isSuccess
								? "Redirecionando para o dashboard..."
								: "Redirecionando..."}
					</p>
				</div>
			</div>
		</div>
	);
}
