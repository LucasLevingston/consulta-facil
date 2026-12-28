// Accounts created by the API `seed` profile (core/seeder). Public seed data, not secrets.
export const ACCOUNTS = {
	patient: {
		email: process.env.E2E_PATIENT_EMAIL || "patient@example.com",
		password: process.env.E2E_PATIENT_PASSWORD || "12345678",
	},
	professional: {
		email: process.env.E2E_PROFESSIONAL_EMAIL || "professional@example.com",
		password: process.env.E2E_PROFESSIONAL_PASSWORD || "12345678",
	},
	admin: {
		email: process.env.E2E_ADMIN_EMAIL || "admin@example.com",
		password: process.env.E2E_ADMIN_PASSWORD || "admin1234",
	},
	receptionist: {
		email: process.env.E2E_RECEPTIONIST_EMAIL || "receptionist@example.com",
		password: process.env.E2E_RECEPTIONIST_PASSWORD || "12345678",
	},
};

export type SeedRole = keyof typeof ACCOUNTS;

export interface Credentials {
	email: string;
	password: string;
}
