import type { SubscriptionResponse } from "@/features/subscriptions";

export interface SubscriptionBannerProps {
	/** Name of the subscribed plan, when it is still on sale. */
	planName?: string;
	subscription: SubscriptionResponse;
}
