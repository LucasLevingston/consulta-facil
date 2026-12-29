// Legal identity of whoever operates this installation. Nothing here has a real
// default: an unset value shows an explicit placeholder instead of invented data.
// Each variable is referenced literally so Next.js can inline it at build time.
export function getLegalInfo() {
	const read = (value: string | undefined) => value?.trim() || undefined;
	const pending = (label: string) => `[${label} A DEFINIR]`;

	return {
		companyName:
			read(process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME) ??
			pending("NOME DO RESPONSÁVEL"),
		cnpj: read(process.env.NEXT_PUBLIC_COMPANY_CNPJ) ?? pending("CPF/CNPJ"),
		forum: read(process.env.NEXT_PUBLIC_LEGAL_FORUM) ?? pending("COMARCA"),
		hostingProvider:
			read(process.env.NEXT_PUBLIC_HOSTING_PROVIDER) ??
			pending("PROVEDOR DO SERVIDOR"),
		emailProvider:
			read(process.env.NEXT_PUBLIC_EMAIL_PROVIDER) ??
			pending("PROVEDOR DE E-MAIL"),
		contactEmail:
			read(process.env.NEXT_PUBLIC_SUPPORT_EMAIL) ??
			read(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
		privacyEmail:
			read(process.env.NEXT_PUBLIC_PRIVACY_EMAIL) ??
			read(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
	};
}
