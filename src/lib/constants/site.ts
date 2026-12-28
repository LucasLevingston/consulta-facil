export const SITE_NAME = "Saúde Fácil";

// Sem NEXT_PUBLIC_SITE_URL, a Vercel informa o domínio de produção do projeto.
export const SITE_URL =
	process.env.NEXT_PUBLIC_SITE_URL ||
	(process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: "http://localhost:3000");

// Os valores padrão são placeholders: configure as variáveis antes de publicar.
export const PRIVACY_EMAIL =
	process.env.NEXT_PUBLIC_PRIVACY_EMAIL || "privacidade@example.com";
export const SUPPORT_EMAIL =
	process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "suporte@example.com";
export const CONTACT_EMAIL =
	process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contato@example.com";
export const LEGAL_ENTITY_NAME =
	process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME || SITE_NAME;
