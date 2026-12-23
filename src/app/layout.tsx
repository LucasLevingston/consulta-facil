import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Providers from "@/providers";

const inter = Inter({
	variable: "--font-sans",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://consulta-facil-next.vercel.app"),
	title: {
		default: "ConsultaFácil — Plataforma para Profissionais de Saúde",
		template: "%s | ConsultaFácil",
	},
	description:
		"Agenda online, prontuário eletrônico, telemedicina e gestão completa para profissionais e clínicas de saúde. Experimente grátis por 7 dias.",
	openGraph: {
		type: "website",
		locale: "pt_BR",
		siteName: "ConsultaFácil",
		title: "ConsultaFácil — Plataforma para Profissionais de Saúde",
		description:
			"Agenda online, prontuário eletrônico, telemedicina e gestão completa para profissionais e clínicas de saúde. Experimente grátis por 7 dias.",
	},
	twitter: {
		card: "summary_large_image",
		title: "ConsultaFácil — Plataforma para Profissionais de Saúde",
		description:
			"Agenda online, prontuário eletrônico, telemedicina e gestão completa para profissionais e clínicas de saúde. Experimente grátis por 7 dias.",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="pt-BR"
			className={`${inter.variable} font-sans h-full antialiased`}
			suppressHydrationWarning
		>
			<head />
			<body className="min-h-screen">
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
