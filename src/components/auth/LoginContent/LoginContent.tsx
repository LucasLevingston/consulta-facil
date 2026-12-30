"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

import LoginForm from "@/components/forms/auth/LoginForm";
import SocialAuthButtons from "@/components/forms/auth/SocialAuthButtons";
import { RegisterTermsNotice } from "@/components/legal/RegisterTermsNotice";
import { env } from "@/env";
import type { LoginInput } from "@/features/auth";
import { claimPendingReferral } from "@/lib/utils/claim-pending-referral";
import { getLoginErrorMessage } from "@/lib/utils/get-login-error-message";
import { getSafeRedirect } from "@/lib/utils/get-safe-redirect";
import { savePostLoginRedirect } from "@/lib/utils/save-post-login-redirect";
import AuthMobileLogo from "../AuthMobileLogo";
import { useLogin } from "../hooks";

export default function LoginContent() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const login = useLogin();

	function signInWithGoogle() {
		savePostLoginRedirect(searchParams.get("redirect"));
		window.location.href = `${env.NEXT_PUBLIC_API_URL}/auth/google/redirect`;
	}

	async function handleLoginSubmit(values: LoginInput) {
		try {
			await login.mutateAsync(values);
			void claimPendingReferral();
			toast.success("Login feito com sucesso!");
			router.push(getSafeRedirect(searchParams.get("redirect"), "/dashboard"));
		} catch (error) {
			toast.error(getLoginErrorMessage(error));
		}
	}

	return (
		<div className="flex flex-1 flex-col items-center justify-center px-6 py-12 lg:px-12">
			<AuthMobileLogo />
			<div className="w-full max-w-sm space-y-8">
				<div className="space-y-2">
					<h2 className="text-2xl font-bold tracking-tight text-foreground">
						Bem-vindo de volta
					</h2>
					<p className="text-sm text-muted-foreground">
						Entre com sua conta para continuar
					</p>
				</div>

				<div className="space-y-3">
					<SocialAuthButtons
						onGoogleClick={signInWithGoogle}
						googleDisabled={false}
						googleLoading={false}
					/>
					<RegisterTermsNotice />
				</div>

				<div className="relative">
					<div className="absolute inset-0 flex items-center">
						<span className="w-full border-t border-border" />
					</div>
					<div className="relative flex justify-center text-xs">
						<span className="bg-background px-3 text-muted-foreground">
							ou continue com e-mail
						</span>
					</div>
				</div>

				<LoginForm onSubmit={handleLoginSubmit} isPending={login.isPending} />

				<p className="text-center text-sm text-muted-foreground">
					Não tem uma conta?{" "}
					<Link
						href="/auth/register"
						className="text-primary font-medium hover:underline"
					>
						Criar conta grátis
					</Link>
				</p>
			</div>
		</div>
	);
}
