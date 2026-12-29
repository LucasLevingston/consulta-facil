import type { LegalContactProps } from "./LegalContact.types";

export function LegalContact({ email }: LegalContactProps) {
	if (!email) return <span>[E-MAIL DE CONTATO A DEFINIR]</span>;

	return (
		<a
			href={`mailto:${email}`}
			className="text-primary underline-offset-4 hover:underline"
		>
			{email}
		</a>
	);
}
