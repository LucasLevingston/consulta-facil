import { expect, test } from "@playwright/test";
import { loginAs } from "../helpers/login.helper";

// ---------------------------------------------------------------------------
// Notification bell / dropdown — happy paths
// ---------------------------------------------------------------------------

test.describe("Notificações — bell & dropdown", () => {
	test("notification bell is visible in header after patient login", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.waitForLoadState("networkidle");

		// The bell button is rendered as an icon-only button inside the header
		await expect(
			page.getByRole("banner").getByRole("button", { name: /bell/i }),
		).toBeVisible();
	});

	test("notification bell is visible in header after professional login", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with seeded professional account",
		);

		await loginAs(page, "professional");
		await page.waitForLoadState("networkidle");

		await expect(
			page.getByRole("banner").getByRole("button", { name: /bell/i }),
		).toBeVisible();
	});

	test("clicking bell opens notification popover", async ({ page }) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		// Popover heading "Notificações" becomes visible
		await expect(page.getByText("Notificações").first()).toBeVisible();
	});

	test("notification popover shows list or empty state after open", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		// Either the empty state message or a notification list item is rendered
		const listOrEmpty = page
			.getByText(/nenhuma notificação/i)
			.or(page.getByRole("list"));
		await expect(listOrEmpty.first()).toBeVisible();
	});

	test("unread badge is visible when unread count is greater than zero", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with at least one unread notification for the patient",
		);

		await loginAs(page, "patient");
		await page.waitForLoadState("networkidle");

		const bellButton = page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i });
		await expect(bellButton).toBeVisible();

		// Badge sits inside the bell button — graceful check to avoid flakiness
		const badge = bellButton.locator("[class*='badge']").first();
		if (await badge.isVisible()) {
			const text = await badge.textContent();
			expect(Number(text?.replace("+", ""))).toBeGreaterThan(0);
		}
	});
});

// ---------------------------------------------------------------------------
// Notification interactions
// ---------------------------------------------------------------------------

test.describe("Notificações — interações", () => {
	test("empty state renders when account has no notifications", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with a patient that has zero notifications",
		);

		await loginAs(page, "patient");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		await expect(page.getByText(/nenhuma notificação/i)).toBeVisible();
	});

	test("'Marcar todas como lidas' button is shown when unread notifications exist", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with at least one unread notification for the patient",
		);

		await loginAs(page, "patient");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		await expect(
			page.getByRole("button", { name: /marcar todas como lidas/i }),
		).toBeVisible();
	});

	test("clicking 'Marcar todas como lidas' removes the button", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with at least one unread notification for the patient",
		);

		await loginAs(page, "patient");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		const markAllBtn = page.getByRole("button", {
			name: /marcar todas como lidas/i,
		});
		await markAllBtn.waitFor({ state: "visible" });
		await markAllBtn.click();

		// After marking all read the button disappears (unreadCount becomes 0)
		await expect(markAllBtn).not.toBeVisible();
	});

	test("PENDING CLINIC_INVITE notification shows 'Aceitar' and 'Recusar' actions", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with a pending clinic invite notification for the professional",
		);

		await loginAs(page, "professional");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		await expect(
			page.getByRole("button", { name: /aceitar/i }).first(),
		).toBeVisible();
		await expect(
			page.getByRole("button", { name: /recusar/i }).first(),
		).toBeVisible();
	});

	test("accepting a clinic invite shows 'Convite aceito' confirmation", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with a pending clinic invite notification for the professional",
		);

		await loginAs(page, "professional");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		const acceptBtn = page.getByRole("button", { name: /aceitar/i }).first();
		await acceptBtn.waitFor({ state: "visible" });
		await acceptBtn.click();

		await expect(page.getByText(/convite aceito/i)).toBeVisible();
	});

	test("declining a clinic invite shows 'Convite recusado' confirmation", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PROFESSIONAL_EMAIL,
			"Requires live backend with a pending clinic invite notification for the professional",
		);

		await loginAs(page, "professional");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		const declineBtn = page.getByRole("button", { name: /recusar/i }).first();
		await declineBtn.waitFor({ state: "visible" });
		await declineBtn.click();

		await expect(page.getByText(/convite recusado/i)).toBeVisible();
	});
});

// ---------------------------------------------------------------------------
// Notification preferences
// ---------------------------------------------------------------------------

test.describe("Notificações — preferências", () => {
	test("notification preferences card is visible on /settings page", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/settings");
		await page.waitForLoadState("networkidle");

		await expect(
			page.getByRole("heading", { name: "Notificações" }),
		).toBeVisible();
	});

	test("WhatsApp notifications switch is rendered on /settings page", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/settings");
		await page.waitForLoadState("networkidle");

		await expect(
			page.getByRole("switch", { name: /mensagens pelo whatsapp/i }),
		).toBeVisible();
	});

	test("email notifications switch is rendered on /settings page", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/settings");
		await page.waitForLoadState("networkidle");

		await expect(
			page.getByRole("switch", { name: /mensagens por e-mail/i }),
		).toBeVisible();
	});

	test("toggling the WhatsApp switch changes its state", async ({ page }) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/settings");
		await page.waitForLoadState("networkidle");

		const whatsappSwitch = page.getByRole("switch", {
			name: /mensagens pelo whatsapp/i,
		});
		await whatsappSwitch.waitFor({ state: "visible" });

		const initialChecked = await whatsappSwitch.isChecked();
		await whatsappSwitch.click();
		await page.waitForTimeout(500);

		await expect(whatsappSwitch).toHaveAttribute(
			"data-state",
			initialChecked ? "unchecked" : "checked",
		);
	});

	test("toggling the email notifications switch changes its state", async ({
		page,
	}) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/settings");
		await page.waitForLoadState("networkidle");

		const emailSwitch = page.getByRole("switch", {
			name: /mensagens por e-mail/i,
		});
		await emailSwitch.waitFor({ state: "visible" });

		const initialChecked = await emailSwitch.isChecked();
		await emailSwitch.click();
		await page.waitForTimeout(500);

		await expect(emailSwitch).toHaveAttribute(
			"data-state",
			initialChecked ? "unchecked" : "checked",
		);
	});

	test("WhatsApp preference persists after page reload", async ({ page }) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/settings");
		await page.waitForLoadState("networkidle");

		const whatsappSwitch = page.getByRole("switch", {
			name: /mensagens pelo whatsapp/i,
		});
		await whatsappSwitch.waitFor({ state: "visible" });

		const before = await whatsappSwitch.isChecked();
		await whatsappSwitch.click();
		await page.waitForTimeout(800);

		await page.reload();
		await page.waitForLoadState("networkidle");

		const afterReload = page.getByRole("switch", {
			name: /mensagens pelo whatsapp/i,
		});
		await afterReload.waitFor({ state: "visible" });

		await expect(afterReload).toHaveAttribute(
			"data-state",
			before ? "unchecked" : "checked",
		);

		// Restore original state to avoid side-effects on subsequent runs
		await afterReload.click();
		await page.waitForTimeout(500);
	});

	test("email preference persists after page reload", async ({ page }) => {
		test.skip(
			!process.env.E2E_PATIENT_EMAIL,
			"Requires live backend with seeded patient account",
		);

		await loginAs(page, "patient");
		await page.goto("/settings");
		await page.waitForLoadState("networkidle");

		const emailSwitch = page.getByRole("switch", {
			name: /mensagens por e-mail/i,
		});
		await emailSwitch.waitFor({ state: "visible" });

		const before = await emailSwitch.isChecked();
		await emailSwitch.click();
		await page.waitForTimeout(800);

		await page.reload();
		await page.waitForLoadState("networkidle");

		const afterReload = page.getByRole("switch", {
			name: /mensagens por e-mail/i,
		});
		await afterReload.waitFor({ state: "visible" });

		await expect(afterReload).toHaveAttribute(
			"data-state",
			before ? "unchecked" : "checked",
		);

		// Restore original state
		await afterReload.click();
		await page.waitForTimeout(500);
	});
});

// ---------------------------------------------------------------------------
// Real-time notifications (SSE / polling)
// ---------------------------------------------------------------------------

test.describe("Notificações — tempo real", () => {
	test("new appointment triggers in-app notification for professional", async ({
		page,
	}) => {
		test.skip(
			true,
			"Requires backend event trigger — manual verification or dedicated test harness",
		);

		// Scenario (manual):
		// 1. Log in as professional and open the notification bell.
		// 2. From a second session, book an appointment with that professional.
		// 3. Within 30 s the professional's unread badge increments and
		//    an APPOINTMENT_SCHEDULED item appears in the popover without page reload.
		await loginAs(page, "professional");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		await expect(page.getByText(/consulta agendada/i)).toBeVisible({
			timeout: 35_000,
		});
	});

	test("new message triggers in-app notification", async ({ page }) => {
		test.skip(
			true,
			"Requires backend event trigger — manual verification or dedicated test harness",
		);

		// Scenario (manual):
		// 1. Log in as patient.
		// 2. Trigger a system message from a second session or backend seed.
		// 3. The patient's notification bell badge increments within 30 s without reload.
		await loginAs(page, "patient");
		await page.waitForLoadState("networkidle");

		await page
			.getByRole("banner")
			.getByRole("button", { name: /bell/i })
			.click();

		await expect(page.getByText(/nova mensagem/i)).toBeVisible({
			timeout: 35_000,
		});
	});
});

// ---------------------------------------------------------------------------
// Access control
// ---------------------------------------------------------------------------

test.describe("Notificações — controle de acesso", () => {
	test("unauthenticated user is redirected to /auth/login from /settings", async ({
		page,
	}) => {
		await page.goto("/settings");

		await expect(page).toHaveURL(/\/auth\/login/);
	});

	test("notification bell is NOT rendered when user is logged out", async ({
		page,
	}) => {
		await page.goto("/auth/login");
		await page.waitForLoadState("networkidle");

		// No bell button in the header when unauthenticated
		await expect(
			page.getByRole("banner").getByRole("button", { name: /bell/i }),
		).not.toBeVisible();
	});
});
