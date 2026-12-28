import { api } from "@/config/api";

export const avatarApi = {
	upload: async (file: File): Promise<void> => {
		const form = new FormData();
		form.append("file", file);
		await api.post("/users/me/avatar", form, {
			headers: { "Content-Type": "multipart/form-data" },
		});
	},
};
