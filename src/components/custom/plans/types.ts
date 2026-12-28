export interface Plan {
	id: string;
	title: string;
	monthlyEquiv: string;
	totalPrice: string;
	period: string;
	description: string;
	features: string[];
	highlight?: boolean;
	isFree?: boolean;
	icon: React.ReactNode;
	maxAppointments?: number | null;
}
