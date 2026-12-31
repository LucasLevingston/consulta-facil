"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useLogin, useRegister } from "@/components/auth/hooks";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { LoginInput, RegisterInput } from "@/features/auth";
import { getLoginErrorMessage } from "@/lib/utils/get-login-error-message";

import LoginForm from "../auth/LoginForm";
import { RegisterForm } from "../auth/registerForm";

export const UserForm = () => {
	const router = useRouter();
	const login = useLogin();
	const register = useRegister();

	async function handleLogin(values: LoginInput) {
		try {
			await login.mutateAsync(values);
			router.push("/dashboard");
		} catch (error) {
			toast.error(getLoginErrorMessage(error));
		}
	}

	async function handleRegister(data: RegisterInput) {
		try {
			await register.mutateAsync(data);
			await login.mutateAsync({ email: data.email, password: data.password });
			router.push("/auth/complete-profile");
		} catch {
			toast.error("Erro ao registrar usuário.");
		}
	}

	return (
		<Tabs
			defaultValue="register"
			className="flex w-full max-w-md flex-col gap-4"
		>
			<TabsList className="grid w-full grid-cols-2">
				<TabsTrigger value="register" className="font-bold">
					Registrar
				</TabsTrigger>
				<TabsTrigger value="login" className="font-bold">
					Entrar
				</TabsTrigger>
			</TabsList>

			<TabsContent value="register">
				<RegisterForm
					onSubmit={handleRegister}
					isPending={register.isPending}
				/>
			</TabsContent>

			<TabsContent value="login">
				<LoginForm onSubmit={handleLogin} isPending={login.isPending} />
			</TabsContent>
		</Tabs>
	);
};
