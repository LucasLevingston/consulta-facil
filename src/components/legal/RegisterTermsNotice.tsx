import Link from "next/link";

export function RegisterTermsNotice() {
	return (
		<p className="text-center text-xs text-muted-foreground">
			Ao criar a conta, você concorda com os{" "}
			<Link href="/terms-of-service" className="underline">
				Termos de Uso
			</Link>{" "}
			e declara ter lido a{" "}
			<Link href="/privacy-policy" className="underline">
				Política de Privacidade
			</Link>
			.
		</p>
	);
}
