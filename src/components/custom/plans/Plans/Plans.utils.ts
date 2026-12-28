import type { ReactNode } from "react";
import { PERIOD_LABELS_SHORT } from "@/components/custom/plans/plan-period.constants";
import type { PlanResponse } from "@/features/plans";
import type { Plan } from "../types";

const HIGHLIGHT_TIERS = new Set(["PRO"]);

export function apiPlanToUiPlan(p: PlanResponse, icon: ReactNode): Plan {
	const limitLabel =
		p.maxAppointments !== null && p.maxAppointments !== undefined
			? `Até ${p.maxAppointments} consultas/mês`
			: "Consultas ilimitadas";
	return {
		id: p.slug,
		title: p.name,
		monthlyEquiv:
			p.price === 0
				? "0,00"
				: p.price.toLocaleString("pt-BR", {
						minimumFractionDigits: 2,
						maximumFractionDigits: 2,
					}),
		totalPrice:
			p.price === 0
				? "Grátis"
				: p.price.toLocaleString("pt-BR", {
						minimumFractionDigits: 2,
						maximumFractionDigits: 2,
					}),
		period: `/${PERIOD_LABELS_SHORT[p.billingPeriod] ?? "mês"}`,
		description: p.description ?? "",
		features: (() => {
			const flat = p.features
				.flatMap((f) => f.split(";").map((s) => s.trim()))
				.filter(Boolean);
			const hasLimit = flat.some((f) => /consultas/i.test(f));
			return [...new Set(hasLimit ? flat : [...flat, limitLabel])];
		})(),
		highlight: HIGHLIGHT_TIERS.has(p.tier),
		isFree: Number(p.price) <= 0,
		icon,
		maxAppointments: p.maxAppointments,
	};
}
