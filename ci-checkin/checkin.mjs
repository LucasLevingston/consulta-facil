import { execSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const WEB = "http://localhost:3000";
const clinicId = readFileSync("out/clinic-id.txt", "utf8").trim();
const browser = await chromium.launch();
const sizes = {
	pc: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
	mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
};

async function context(size, storageState) {
	const ctx = await browser.newContext({ ...sizes[size], storageState, locale: "pt-BR", timezoneId: "UTC" });
	await ctx.route(/pravatar|randomuser/, (r) => r.abort());
	return ctx;
}

async function login(email) {
	const ctx = await context("pc");
	const page = await ctx.newPage();
	await page.goto(`${WEB}/auth/login`);
	await page.waitForSelector('[data-testid="login-form"][data-hydrated="true"]');
	await page.getByLabel(/e-?mail/i).fill(email);
	await page.getByLabel(/senha|password/i).fill("12345678");
	await page.getByTestId("login-form").getByRole("button", { name: /entrar|login/i }).click();
	await page.waitForURL((u) => !u.pathname.startsWith("/auth/login"), { timeout: 30000 });
	await page.waitForTimeout(2000);
	const state = await ctx.storageState();
	await ctx.close();
	return state;
}

async function shot(state, path, name, ready) {
	for (const size of Object.keys(sizes)) {
		const ctx = await context(size, state);
		const page = await ctx.newPage();
		await page.goto(`${WEB}${path}`);
		try {
			await page.getByText(ready).first().waitFor({ timeout: 30000 });
		} catch (e) {
			await page.screenshot({ path: `out/falha-${name}-${size}.png` });
			console.log("URL", page.url(), (await page.innerText("body")).slice(0, 800));
			throw e;
		}
		for (const theme of ["light", "dark"]) {
			await page.emulateMedia({ colorScheme: theme });
			await page.waitForTimeout(1200);
			mkdirSync(`out/features/${name}`, { recursive: true });
			await page.screenshot({ path: `out/features/${name}/${theme}-${size}.png` });
		}
		await ctx.close();
	}
}

const patient = await login("patient@example.com");
const desk = await login("receptionist@example.com");

await shot(desk, `/clinics/${clinicId}/queue`, "checkin-qr-clinica", /escaneiam/);
await shot(desk, "/dashboard/reception", "recepcao-antes", "Marina Exemplo");

// Paciente lê o QR da clínica e entra na fila.
await shot(patient, `/clinics/${clinicId}/checkin`, "checkin-paciente", "Selecione sua consulta");
{
	const ctx = await context("mobile", patient);
	const page = await ctx.newPage();
	await page.goto(`${WEB}/clinics/${clinicId}/checkin`);
	await page.getByRole("button", { name: "Check-in" }).first().click();
	await page.getByText("Na fila", { exact: true }).first().waitFor();
	mkdirSync("out/features/checkin-paciente-na-fila", { recursive: true });
	for (const theme of ["light", "dark"]) {
		await page.emulateMedia({ colorScheme: theme });
		await page.waitForTimeout(1200);
		await page.screenshot({ path: `out/features/checkin-paciente-na-fila/${theme}-mobile.png` });
	}
	await ctx.close();
	console.log("OK paciente fez check-in");
}

// Atendente coloca outro paciente na fila.
{
	const ctx = await context("pc", desk);
	const page = await ctx.newPage();
	await page.goto(`${WEB}/dashboard/reception`);
	const row = page
		.locator("li", { hasText: "Carlos Modelo" })
		.filter({ has: page.getByRole("button", { name: "Colocar na fila" }) });
	await row.getByRole("button", { name: "Colocar na fila" }).click();
	await page.getByText("Carlos Modelo está na fila.").waitFor();
	await row.waitFor({ state: "detached" });
	await page.getByText("Fila de espera (2)").waitFor();
	await ctx.close();
	console.log("OK recepção colocou na fila; fila com 2 pacientes");
}

// Hora de chegada plausível nos prints (o servidor de teste roda em UTC, à noite).
execSync(
	`psql -h localhost -U postgres -d consulta_facil_db -v ON_ERROR_STOP=1 -c "UPDATE appointments SET checked_in_at = scheduled_at - interval '12 minutes' WHERE status = 'CHECKED_IN' AND scheduled_at::date = current_date"`,
);

await shot(desk, "/dashboard/reception", "recepcao-fila", "Fila de espera (2)");
await browser.close();
console.log("TUDO OK");
