/** Plan names by live plan slug (plans.slug). Used when the plan is missing from the loaded catalog. */
export const PLAN_LABELS: Record<string, string> = {
	free: "Gratuito",
	starter: "Starter",
	pro: "Pro",
	clinic: "Clínica",
};

/** Label shown while the user is on the free trial, which gives Pro access. */
export const TRIAL_PLAN_LABEL = "Pro (teste gratuito)";
