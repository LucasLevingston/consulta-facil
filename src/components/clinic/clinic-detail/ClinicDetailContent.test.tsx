import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
	useParams: vi.fn(() => ({
		id: "clinic-123",
	})),
	useRouter: vi.fn(() => ({
		replace: vi.fn(),
	})),
	useSearchParams: vi.fn(() => ({
		get: vi.fn((key: string) => {
			if (key === "tab") return "overview";
			return null;
		}),
		toString: vi.fn(() => "tab=overview"),
	})),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

const { mockClinicDetailBody } = vi.hoisted(() => ({
	mockClinicDetailBody: vi.fn(
		({
			clinicId,
			activeTab,
			setTab,
		}: {
			clinicId: string;
			activeTab: string;
			setTab: (tab: string) => void;
		}) => (
			<div data-testid="clinic-detail-body">
				<p>Clinic ID: {clinicId}</p>
				<p>Active Tab: {activeTab}</p>
				<button type="button" onClick={() => setTab("members")}>
					Switch Tab
				</button>
			</div>
		),
	),
}));

vi.mock("./ClinicDetailBody", () => ({
	ClinicDetailBody: mockClinicDetailBody,
}));

import { ClinicDetailContent } from "./ClinicDetailContent";

describe("ClinicDetailContent", () => {
	it("renders suspense boundary wrapper", () => {
		render(<ClinicDetailContent />);
		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders clinic detail body component", () => {
		render(<ClinicDetailContent />);
		expect(screen.getByTestId("clinic-detail-body")).toBeInTheDocument();
	});

	it("passes clinic ID from params to ClinicDetailBody", () => {
		render(<ClinicDetailContent />);
		expect(screen.getByText("Clinic ID: clinic-123")).toBeInTheDocument();
	});

	it("passes default tab (overview) when no tab query param", () => {
		render(<ClinicDetailContent />);
		expect(screen.getByText("Active Tab: overview")).toBeInTheDocument();
	});

	it("renders ClinicDetailBody with setTab callback", () => {
		render(<ClinicDetailContent />);
		expect(mockClinicDetailBody).toHaveBeenCalled();
		const calls = mockClinicDetailBody.mock.calls;
		const lastCall = calls[calls.length - 1][0];
		expect(lastCall).toHaveProperty("clinicId");
		expect(lastCall).toHaveProperty("activeTab");
		expect(lastCall).toHaveProperty("setTab");
		expect(lastCall.clinicId).toBe("clinic-123");
		expect(lastCall.activeTab).toBe("overview");
		expect(typeof lastCall.setTab).toBe("function");
	});
});
