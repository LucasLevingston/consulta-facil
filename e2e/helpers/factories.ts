import type { Credentials } from "./accounts";
import { apiJson, forgetToken, tokenFor } from "./api";
import { generateCpf } from "./generate-cpf";

export interface TestUser extends Credentials {
	name: string;
	userId: string;
}

export interface TestProfessional extends TestUser {
	profileId: string;
}

export interface Appointment {
	id: string;
	status: string;
	scheduledAt: string;
	patientName: string;
	professionalName: string;
	cancellationReason?: string;
	rating?: number | null;
	ratingComment?: string | null;
}

const PASSWORD = "SenhaE2e!123";
let sequence = 0;

export function uniqueSuffix(): string {
	sequence += 1;
	return `${Date.now().toString(36)}${sequence}${Math.floor(Math.random() * 1000)}`;
}

export async function createPatient(label = "Paciente"): Promise<TestUser> {
	const suffix = uniqueSuffix();
	const name = `${label} ${suffix}`;
	const email = `e2e_${suffix}@example.com`;
	await apiJson("POST", "/auth/register", {
		name,
		email,
		password: PASSWORD,
		cpf: generateCpf(),
	});
	const me = await apiJson<{ id: string }>(
		"GET",
		"/users/me",
		undefined,
		await tokenFor({ email, password: PASSWORD }),
	);
	return { name, email, password: PASSWORD, userId: me.id };
}

const WEEK = [
	"MONDAY",
	"TUESDAY",
	"WEDNESDAY",
	"THURSDAY",
	"FRIDAY",
	"SATURDAY",
	"SUNDAY",
];

export async function applyAsProfessional(
	user: TestUser,
): Promise<TestProfessional> {
	const profile = await apiJson<{ id: string }>(
		"POST",
		"/professionals",
		{
			profession: "MEDICO",
			specialty: "CARDIOLOGIA",
			licenseNumber: `CRM-${uniqueSuffix()}`.slice(0, 50),
		},
		await tokenFor(user),
	);
	return { ...user, profileId: profile.id };
}

/** For tests that book "later today": open all day, so they pass at any hour. */
export const ALL_DAY = { startTime: "00:00", endTime: "23:59" };

/** Approved professional with a 7-day agenda (08:00-18:00 by default), isolated from the seed data. */
export async function createProfessional(
	label = "Doutora",
	hours: { startTime: string; endTime: string } = {
		startTime: "08:00",
		endTime: "18:00",
	},
): Promise<TestProfessional> {
	const professional = await applyAsProfessional(await createPatient(label));
	await apiJson(
		"PUT",
		`/professionals/${professional.profileId}/approve`,
		undefined,
		await tokenFor("admin"),
	);
	// The role changes on approval; drop the token issued before it.
	forgetToken(professional.email);
	await apiJson(
		"PUT",
		"/professionals/me/schedule",
		WEEK.map((dayOfWeek) => ({
			dayOfWeek,
			...hours,
			consultationDurationMinutes: 30,
			breakBetweenConsultationsMinutes: 0,
			isActive: true,
		})),
		await tokenFor(professional),
	);
	return professional;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Local wall-clock date-time, the format the API stores (LocalDateTime). */
export function localDateTime(
	daysAhead: number,
	hour: number,
	minute = 0,
): string {
	const d = new Date(Date.now() + daysAhead * 86_400_000);
	// Tests run with TZ=America/Fortaleza, the API business timezone.
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(hour)}:${pad(minute)}:00`;
}

/**
 * Last start time today that still fits a 30-minute consultation before the all-day agenda
 * closes at 23:59. Built on each call so it always follows the clock.
 */
function lastStartToday(): Date {
	const d = new Date();
	d.setHours(23, 25, 0, 0);
	return d;
}

/** False once the last same-day start has passed (23:25 onwards): nothing "later today" can be booked. */
export function canBookLaterToday(): boolean {
	return Date.now() < lastStartToday().getTime();
}

/** A time still ahead of now but on today's date, whatever time CI runs. Check canBookLaterToday first. */
export function laterToday(minutesAhead = 15): string {
	const now = new Date();
	const d = new Date(
		Math.min(now.getTime() + minutesAhead * 60_000, lastStartToday().getTime()),
	);
	return localDateTime(0, d.getHours(), d.getMinutes());
}

export async function book(
	patient: Credentials,
	professional: TestProfessional,
	scheduledAt: string,
	extra: Record<string, unknown> = {},
): Promise<Appointment> {
	return apiJson<Appointment>(
		"POST",
		"/appointments",
		{
			professionalId: professional.profileId,
			scheduledAt,
			reason: "Consulta E2E",
			...extra,
		},
		await tokenFor(patient),
	);
}

export async function getAppointment(
	who: Credentials,
	id: string,
): Promise<Appointment> {
	return apiJson<Appointment>(
		"GET",
		`/appointments/${id}`,
		undefined,
		await tokenFor(who),
	);
}

export async function createClinic(
	owner: TestProfessional,
): Promise<{ id: string; name: string }> {
	const name = `Clinica ${uniqueSuffix()}`;
	return apiJson(
		"POST",
		"/clinics",
		{ name, city: "Fortaleza", state: "CE", address: "Rua E2E, 1" },
		await tokenFor(owner),
	);
}

export async function createReceptionist(
	owner: TestProfessional,
	clinicId: string,
): Promise<TestUser> {
	const user = await createPatient("Recepcao");
	const invite = await apiJson<{ id: string }>(
		"POST",
		`/clinics/${clinicId}/receptionists`,
		{ email: user.email },
		await tokenFor(owner),
	);
	await apiJson(
		"PUT",
		`/notifications/${invite.id}/accept`,
		undefined,
		await tokenFor(user),
	);
	forgetToken(user.email);
	return user;
}

/** Local calendar date (YYYY-MM-DD), the format the API stores as LocalDate. */
export function localDate(daysAhead: number): string {
	const d = new Date(Date.now() + daysAhead * 86_400_000);
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export interface TestExamLab {
	id: string;
	name: string;
}

const EVERY_DAY = [
	"MONDAY",
	"TUESDAY",
	"WEDNESDAY",
	"THURSDAY",
	"FRIDAY",
	"SATURDAY",
	"SUNDAY",
];

/** Exam lab created by the admin, open all week in 30-minute slots from 00:00. */
export async function createExamLab(): Promise<TestExamLab> {
	const name = `Laboratorio E2E ${uniqueSuffix()}`;
	const adminToken = await tokenFor("admin");
	const lab = await apiJson<TestExamLab>(
		"POST",
		"/exam-labs",
		{ name, city: "Fortaleza", state: "CE", address: "Rua E2E, 1" },
		adminToken,
	);
	await apiJson(
		"PUT",
		`/exam-labs/${lab.id}/hours`,
		EVERY_DAY.map((dayOfWeek) => ({
			dayOfWeek,
			openTime: "00:00",
			closeTime: "23:59",
			slotDurationMinutes: 30,
			isOpen: true,
		})),
		adminToken,
	);
	return { id: lab.id, name };
}
