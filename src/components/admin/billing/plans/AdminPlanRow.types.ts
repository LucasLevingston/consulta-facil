import type { PlanResponse } from "@/features/plans";

export interface AdminPlanRowProps {
	plan: PlanResponse;
	isDeactivating: boolean;
	onDeactivate: (plan: PlanResponse) => void;
}
