import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClinicDetailTabs } from "./ClinicDetailTabs";

vi.mock("@/components/clinic/clinic-overview-tab", () => ({
	ClinicOverviewTab: () => (
		<div data-testid="clinic-overview-tab">Overview</div>
	),
}));
vi.mock("@/components/clinic/clinic-members-tab", () => ({
	ClinicMembersTab: () => <div data-testid="clinic-members-tab">Members</div>,
}));
vi.mock("@/components/clinic/clinic-appointments-tab", () => ({
	ClinicAppointmentsTab: () => (
		<div data-testid="clinic-appointments-tab">Appointments</div>
	),
}));
vi.mock("@/components/clinic/clinic-financial-tab", () => ({
	ClinicFinancialTab: () => (
		<div data-testid="clinic-financial-tab">Financial</div>
	),
}));
vi.mock("@/components/ui/tabs", () => ({
	Tabs: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="tabs">{children}</div>
	),
	TabsList: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="tabs-list">{children}</div>
	),
	TabsTrigger: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => (
		<button type="button" data-testid={`trigger-${value}`}>
			{children}
		</button>
	),
	TabsContent: ({
		children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => <div data-testid={`content-${value}`}>{children}</div>,
}));

import { vi } from "vitest";

const mockClinic = {
	id: "clinic-1",
	name: "Test Clinic",
	members: [{ id: "member-1" }, { id: "member-2" }],
};

describe("ClinicDetailTabs", () => {
	it("renders tabs component with all trigger buttons", () => {
		render(
			<ClinicDetailTabs
				clinic={mockClinic}
				activeTab="overview"
				onTabChange={() => {}}
				isMember={false}
				isManager={false}
				currentUserId="user-1"
				myProfessionalProfileId="prof-1"
			/>,
		);
		expect(screen.getByTestId("tabs")).toBeInTheDocument();
		expect(screen.getByTestId("tabs-list")).toBeInTheDocument();
	});

	it("displays overview trigger and content by default", () => {
		render(
			<ClinicDetailTabs
				clinic={mockClinic}
				activeTab="overview"
				onTabChange={() => {}}
				isMember={false}
				isManager={false}
				currentUserId="user-1"
				myProfessionalProfileId="prof-1"
			/>,
		);
		expect(screen.getByTestId("trigger-overview")).toBeInTheDocument();
		expect(screen.getByText("Visão Geral")).toBeInTheDocument();
		expect(screen.getByTestId("clinic-overview-tab")).toBeInTheDocument();
	});

	it("displays members trigger with count", () => {
		render(
			<ClinicDetailTabs
				clinic={mockClinic}
				activeTab="overview"
				onTabChange={() => {}}
				isMember={false}
				isManager={false}
				currentUserId="user-1"
				myProfessionalProfileId="prof-1"
			/>,
		);
		expect(screen.getByText("Profissionais (2)")).toBeInTheDocument();
	});

	it("renders appointments tab only when isMember is true", () => {
		const { rerender } = render(
			<ClinicDetailTabs
				clinic={mockClinic}
				activeTab="overview"
				onTabChange={() => {}}
				isMember={false}
				isManager={false}
				currentUserId="user-1"
				myProfessionalProfileId="prof-1"
			/>,
		);
		expect(
			screen.queryByTestId("trigger-appointments"),
		).not.toBeInTheDocument();

		rerender(
			<ClinicDetailTabs
				clinic={mockClinic}
				activeTab="overview"
				onTabChange={() => {}}
				isMember={true}
				isManager={false}
				currentUserId="user-1"
				myProfessionalProfileId="prof-1"
			/>,
		);
		expect(screen.getByTestId("trigger-appointments")).toBeInTheDocument();
		expect(screen.getByText("Consultas")).toBeInTheDocument();
	});

	it("renders financial tab only when isManager is true", () => {
		const { rerender } = render(
			<ClinicDetailTabs
				clinic={mockClinic}
				activeTab="overview"
				onTabChange={() => {}}
				isMember={false}
				isManager={false}
				currentUserId="user-1"
				myProfessionalProfileId="prof-1"
			/>,
		);
		expect(screen.queryByTestId("trigger-financial")).not.toBeInTheDocument();

		rerender(
			<ClinicDetailTabs
				clinic={mockClinic}
				activeTab="overview"
				onTabChange={() => {}}
				isMember={false}
				isManager={true}
				currentUserId="user-1"
				myProfessionalProfileId="prof-1"
			/>,
		);
		expect(screen.getByTestId("trigger-financial")).toBeInTheDocument();
		expect(screen.getByText("Financeiro")).toBeInTheDocument();
	});

	it("displays clinic overview tab content when active", () => {
		render(
			<ClinicDetailTabs
				clinic={mockClinic}
				activeTab="overview"
				onTabChange={() => {}}
				isMember={false}
				isManager={false}
				currentUserId="user-1"
				myProfessionalProfileId="prof-1"
			/>,
		);
		expect(screen.getByTestId("clinic-overview-tab")).toBeInTheDocument();
	});
});
