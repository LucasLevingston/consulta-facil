export const SITE_NAME = "Saúde Fácil";

// Sem NEXT_PUBLIC_SITE_URL, a Vercel informa o domínio de produção do projeto.
export const SITE_URL =
	process.env.NEXT_PUBLIC_SITE_URL ||
	(process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: "http://localhost:3000");

// Placeholder: configure a variável antes de publicar. Os dados legais dos Termos
// e da Privacidade ficam em src/config/legal.ts.
export const CONTACT_EMAIL =
	process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contato@example.com";
