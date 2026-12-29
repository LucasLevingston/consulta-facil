import type { PrescriptionInput } from "@/lib/schemas/prescription/prescription.schema";

export interface PrescriptionFormProps {
	isPending: boolean;
	onSubmit: (data: PrescriptionInput) => void;
	onCancel: () => void;
}
