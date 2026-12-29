import {
	BadgeCheck,
	BadgePercent,
	CreditCard,
	FileText,
	Layers,
	Settings,
	Sliders,
	Tag,
	Users,
	Wallet,
} from "lucide-react";
import { env } from "@/env";

const ALL_SECTIONS = [
	{
		href: "/admin/billing/plans",
		icon: Layers,
		title: "Planos",
		description: "Planos de assinatura da plataforma",
	},
	{
		href: "/admin/billing/subscriptions",
		icon: BadgeCheck,
		title: "Assinaturas",
		description: "Assinaturas ativas de usuários",
	},
	{
		href: "/admin/billing/payments",
		icon: CreditCard,
		title: "Pagamentos",
		description: "Todos os pagamentos processados",
	},
	{
		href: "/admin/billing/invoices",
		icon: FileText,
		title: "Notas Fiscais",
		description: "Notas fiscais geradas",
	},
	{
		href: "/admin/billing/features",
		icon: Tag,
		title: "Features",
		description: "Recursos dos planos",
	},
	{
		href: "/admin/billing/system-fees",
		icon: Sliders,
		title: "Taxas do Sistema",
		description: "Taxas cobradas por tipo de pagamento",
	},
	{
		href: "/admin/billing/settings",
		icon: Settings,
		title: "Configurações",
		description: "Configurações globais de cobrança",
	},
	{
		href: "/admin/billing/coupons",
		icon: Tag,
		title: "Cupons",
		description: "Histórico de uso de cupons",
	},
	{
		href: "/admin/billing/referrals",
		icon: Users,
		title: "Indicações",
		description: "Programa de indicação",
	},
	{
		href: "/admin/billing/commissions",
		icon: BadgePercent,
		title: "Comissões",
		description: "Comissões de indicação",
	},
	{
		href: "/admin/billing/wallets",
		icon: Wallet,
		title: "Carteiras",
		description: "Carteiras financeiras dos usuários",
	},
];

const GATEWAY_SECTIONS = ["/admin/billing/payments", "/admin/billing/wallets"];

export const BILLING_NAV_SECTIONS = ALL_SECTIONS.filter(
	(section) =>
		env.NEXT_PUBLIC_BILLING_WALLET_ENABLED ||
		!GATEWAY_SECTIONS.includes(section.href),
);
