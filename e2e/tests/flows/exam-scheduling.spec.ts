import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, tokenFor } from "../../helpers/api";
import {
	book,
	createExamLab,
	createPatient,
	createProfessional,
	localDate,
	localDateTime,
	type TestExamLab,
	type TestProfessional,
	type TestUser,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

interface ExamScheduling {
	id: string;
	status: string;
	examLabId: string;
	scheduledTime: string;
}

interface ExamRequest {
	id: string;
	status: string;
	schedulingId?: string;
}

let professional: TestProfessional;
let lab: TestExamLab;

test.beforeAll(async () => {
	professional = await createProfessional("Agendamento");
	lab = await createExamLab();
});

/** Creates a pending exam request on a fresh appointment of `person`. */
async function pendingExam(
	person: TestUser,
	daysAhead: number,
): Promise<ExamRequest> {
	const appointment = await book(
		person,
		professional,
		localDateTime(daysAhead, 9),
	);
	return apiJson<ExamRequest>(
		"POST",
		`/appointments/${appointment.id}/exams`,
		{ examName: "HEMOGRAMA_COMPLETO" },
		await tokenFor(professional),
	);
}

async function schedule(
	person: TestUser,
	examRequestId: string,
	scheduledTime: string,
	daysAhead = 5,
) {
	return apiRequest(
		"POST",
		"/exam-schedulings",
		{
			examRequestId,
			examLabId: lab.id,
			scheduledDate: localDate(daysAhead),
			scheduledTime,
		},
		await tokenFor(person),
	);
}

test.describe("Agendamento de exame pelo paciente", () => {
	test("paciente agenda no laboratório e cancela pela lista de exames", async ({
		as,
	}) => {
		const person = await createPatient("AgendaExame");
		const exam = await pendingExam(person, 22);

		const created = await apiRequest(
			"POST",
			"/exam-schedulings",
			{
				examRequestId: exam.id,
				examLabId: lab.id,
				scheduledDate: localDate(5),
				scheduledTime: "09:00",
			},
			await tokenFor(person),
		);
		expect(created.status, await created.clone().text()).toBe(201);
		const scheduling = (await created.json()) as ExamScheduling;
		expect(scheduling.status).toBe("SCHEDULED");

		const page = await as(person);
		await open(page, "/dashboard/exams");
		await expect(page.getByText("Agendado", { exact: true })).toBeVisible();
		await expect(page.getByText(lab.name)).toBeVisible();
		await page.getByRole("button", { name: "Cancelar agendamento" }).click();

		await expect(
			page.getByRole("link", { name: /escolher laboratório/i }),
		).toBeVisible();
		await expect(
			page.getByRole("button", { name: "Cancelar agendamento" }),
		).toHaveCount(0);
		const mine = await apiJson<ExamRequest[]>(
			"GET",
			"/exams/my",
			undefined,
			await tokenFor(person),
		);
		expect(mine.find((e) => e.id === exam.id)?.status).toBe("PENDING");
	});

	test("regras de agendamento: horário fora da grade, horário ocupado e cancelamento alheio", async () => {
		const first = await createPatient("SlotUm");
		const second = await createPatient("SlotDois");
		const examFirst = await pendingExam(first, 23);
		const examSecond = await pendingExam(second, 24);

		const offGrid = await schedule(first, examFirst.id, "09:15");
		expect(offGrid.status).toBe(400);
		expect(await offGrid.text()).toContain("does not offer this time slot");

		const taken = await schedule(first, examFirst.id, "10:00");
		expect(taken.status, await taken.clone().text()).toBe(201);
		const booked = (await taken.json()) as ExamScheduling;

		const clash = await schedule(second, examSecond.id, "10:00");
		expect(clash.status).toBe(400);
		expect(await clash.text()).toContain("no longer available");

		const cancelByOther = await apiRequest(
			"DELETE",
			`/exam-schedulings/${booked.id}`,
			undefined,
			await tokenFor(second),
		);
		expect(cancelByOther.status).toBe(400);
		expect(await cancelByOther.text()).toContain("does not belong");
	});
});
