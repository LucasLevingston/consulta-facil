import { expect, test } from "../../fixtures/auth.fixture";
import { apiJson, apiRequest, forgetToken, tokenFor } from "../../helpers/api";
import {
	applyAsProfessional,
	createPatient,
	type TestProfessional,
} from "../../helpers/factories";
import { open } from "../../helpers/ui";

type ApplicationStatus = { status: string };

async function statusOf(applicant: TestProfessional): Promise<string> {
	forgetToken(applicant.email);
	const body = await apiJson<ApplicationStatus>(
		"GET",
		"/professionals/application-status",
		undefined,
		await tokenFor(applicant),
	);
	return body.status;
}

test.describe("Admin: candidaturas profissionais", () => {
	test("decisões são independentes: aprova a primeira, a segunda segue pendente até ser recusada", async ({
		adminPage: page,
	}) => {
		const approved = await applyAsProfessional(
			await createPatient("Candidata Aprovada"),
		);
		const rejected = await applyAsProfessional(
			await createPatient("Candidata Recusada"),
		);

		await open(page, "/admin/requests");
		const cardOf = (who: TestProfessional) =>
			page.getByTestId("application-card").filter({ hasText: who.name });

		await cardOf(approved).getByRole("button", { name: "Aprovar" }).click();
		await expect(
			page.getByText(`${approved.name} aprovado com sucesso`),
		).toBeVisible();
		await expect(cardOf(approved)).toHaveCount(0);

		await expect(cardOf(rejected)).toBeVisible();
		await cardOf(rejected).getByRole("button", { name: "Recusar" }).click();
		await expect(page.getByText("Solicitação recusada").first()).toBeVisible();
		await expect(cardOf(rejected)).toHaveCount(0);

		await expect.poll(() => statusOf(approved)).toBe("ACTIVE");
		await expect.poll(() => statusOf(rejected)).toBe("REJECTED");
	});

	test("candidata aprovada sai da fila ao recarregar a tela e a API confirma o papel", async ({
		adminPage: page,
	}) => {
		const applicant = await applyAsProfessional(
			await createPatient("Candidata Recarga"),
		);

		await open(page, "/admin/requests");
		const card = page
			.getByTestId("application-card")
			.filter({ hasText: applicant.name });
		await card.getByRole("button", { name: "Aprovar" }).click();
		await expect(
			page.getByText(`${applicant.name} aprovado com sucesso`),
		).toBeVisible();

		await open(page, "/admin/requests");
		await expect(
			page.getByTestId("application-card").filter({ hasText: applicant.name }),
		).toHaveCount(0);
		await expect.poll(() => statusOf(applicant)).toBe("ACTIVE");
	});

	test("usuário comum não aprova nem recusa candidatura pela API", async () => {
		const applicant = await applyAsProfessional(
			await createPatient("Candidata Protegida"),
		);
		const patient = await createPatient("Paciente Sem Poder");
		const patientToken = await tokenFor(patient);

		for (const action of ["approve", "reject"] as const) {
			const response = await apiRequest(
				"PUT",
				`/professionals/${applicant.profileId}/${action}`,
				undefined,
				patientToken,
			);
			expect(response.status, action).toBe(403);
		}

		await expect.poll(() => statusOf(applicant)).toBe("PENDING_REVIEW");
	});
});
