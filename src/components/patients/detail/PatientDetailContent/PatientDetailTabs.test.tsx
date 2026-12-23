import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("./PatientInfoCard", () => ({
	PatientInfoCard: () => <div>PatientInfoCard</div>,
}));
vi.mock("./PatientMedicalRecord", () => ({
	PatientMedicalRecord: () => <div>PatientMedicalRecord</div>,
}));
vi.mock("./PatientAppointmentHistory", () => ({
	PatientAppointmentHistory: () => <div>PatientAppointmentHistory</div>,
}));

import { PatientDetailTabs } from "./PatientDetailTabs";

const patient = { id: "1", name: "Maria" } as any;

describe("PatientDetailTabs", () => {
	it("renders all 3 tab triggers", () => {
		render(
			<PatientDetailTabs
				patient={patient}
				appointments={[]}
				medicalRecord={undefined}
				activeTab="info"
				onTabChange={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("tab", { name: "Informações" }),
		).toBeInTheDocument();
		expect(screen.getByRole("tab", { name: "Prontuário" })).toBeInTheDocument();
		expect(screen.getByRole("tab", { name: "Consultas" })).toBeInTheDocument();
	});

	it("renders PatientInfoCard on info tab", () => {
		render(
			<PatientDetailTabs
				patient={patient}
				appointments={[]}
				medicalRecord={undefined}
				activeTab="info"
				onTabChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("PatientInfoCard")).toBeInTheDocument();
	});

	it("renders empty prontuario message when no medicalRecord", () => {
		render(
			<PatientDetailTabs
				patient={patient}
				appointments={[]}
				medicalRecord={undefined}
				activeTab="prontuario"
				onTabChange={vi.fn()}
			/>,
		);
		expect(
			screen.getByText("Nenhum prontuário registrado."),
		).toBeInTheDocument();
	});

	it("renders PatientMedicalRecord when medicalRecord provided", () => {
		render(
			<PatientDetailTabs
				patient={patient}
				appointments={[]}
				medicalRecord={{ id: "mr1" } as any}
				activeTab="prontuario"
				onTabChange={vi.fn()}
			/>,
		);
		expect(screen.getByText("PatientMedicalRecord")).toBeInTheDocument();
	});

	it("calls onTabChange when tab is clicked", async () => {
		const onTabChange = vi.fn();
		render(
			<PatientDetailTabs
				patient={patient}
				appointments={[]}
				medicalRecord={undefined}
				activeTab="info"
				onTabChange={onTabChange}
			/>,
		);
		await userEvent.click(screen.getByRole("tab", { name: "Consultas" }));
		expect(onTabChange).toHaveBeenCalledWith("consultas");
	});
});
