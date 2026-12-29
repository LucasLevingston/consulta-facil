import type { PrescriptionResponse } from "@/lib/schemas/prescription/prescription-response.schema";

export interface PrescriptionListProps {
	prescriptions: PrescriptionResponse[];
}
