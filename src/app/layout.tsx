import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { getFeatureFlags } from "@/config/features";
import { SITE_URL } from "@/lib/constants/site";
import Providers from "@/providers";

const inter = Inter({
	variable: "--font-sans",
	subsets: ["latin"],
});

const video = getFeatureFlags().video ? "telemedicina, " : "";
const description = `Agenda online, prontuário eletrônico, ${video}gestão completa para profissionais e clínicas de saúde. 14 dias de teste para profissionais.`;

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: "Saúde Fácil — Plataforma para Profissionais de Saúde",
		template: "%s | Saúde Fácil",
	},
	description,
	openGraph: {
		type: "website",
		locale: "pt_BR",
		siteName: "Saúde Fácil",
		title: "Saúde Fácil — Plataforma para Profissionais de Saúde",
		description,
	},
	twitter: {
		card: "summary_large_image",
		title: "Saúde Fácil — Plataforma para Profissionais de Saúde",
		description,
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
