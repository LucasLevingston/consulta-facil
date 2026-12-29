import { api } from "@/config/api";
import type { WalkInResponse } from "@/lib/schemas/appointment/walk-in-appointment.schema";
import type { WalkInPayload } from "@/lib/schemas/appointment/walk-in-payload.types";

export const appointmentWalkInApi = {
	register: async (data: WalkInPayload): Promise<WalkInResponse> => {
		const response = await api.post<WalkInResponse>(
			"/appointments/walk-in",
			data,
		);
		return response.data;
	},
};
