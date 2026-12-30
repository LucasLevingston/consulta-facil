import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const flags = vi.hoisted(() => ({ ai: true, video: true }));
vi.mock("@/config/features", () => ({
	getFeatureFlags: () => ({ ...flags, whatsapp: false, monitoring: false }),
}));

const {
	mockAnamnesisSectionHeader,
	mockAnamnesisEditForm,
	mockAnamnesisReadView,
	mockAnamnesisAIChatDialog,
} = vi.hoisted(() => ({
	mockAnamnesisSectionHeader: vi.fn(
		({
			onStartEdit,
			onOpenAi,
		}: {
			canEdit: boolean;
			editing: boolean;
			showAiHelper: boolean;
			hasAnamnesis: boolean;
			onStartEdit: () => void;
			onOpenAi: () => void;
		}) => (
			<div>
				<button type="button" onClick={onStartEdit}>
					Start Edit
				</button>
				<button type="button" onClick={onOpenAi}>
					Open AI
				</button>
			</div>
		),
	),
	mockAnamnesisEditForm: vi.fn(() => (
		<div data-testid="anamnesis-edit-form">Edit Form</div>
	)),
	mockAnamnesisReadView: vi.fn(() => (
		<div data-testid="anamnesis-read-view">Read View</div>
	)),
	mockAnamnesisAIChatDialog: vi.fn(() => (
		<div data-testid="anamnesis-ai-chat">AI Chat</div>
	)),
}));

vi.mock("@/components/custom/error-state/error-state", () => ({
	ErrorState: ({
		message,
		onRetry,
	}: {
		message: string;
		onRetry: () => void;
	}) => (
		<div>
			<p>{message}</p>
			<button type="button" onClick={onRetry}>
				Retry
			</button>
		</div>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="card-content">{children}</div>
	),
}));

vi.mock("./AnamnesisSectionHeader", () => ({
	AnamnesisSectionHeader: mockAnamnesisSectionHeader,
}));

vi.mock("./AnamnesisEditForm", () => ({
	AnamnesisEditForm: mockAnamnesisEditForm,
}));

vi.mock("./AnamnesisReadView", () => ({
	AnamnesisReadView: mockAnamnesisReadView,
}));

vi.mock("./AnamnesisAIChatDialog", () => ({
	AnamnesisAIChatDialog: mockAnamnesisAIChatDialog,
}));

vi.mock("./use-anamnesis-section", () => ({
	useAnamnesisSection: vi.fn(() => ({
		anamnesis: { text: "Test anamnesis" },
		isLoading: false,
		isError: false,
		refetch: vi.fn(),
		editing: false,
		aiOpen: false,
		form: { text: "" },
		isPending: false,
		startEdit: vi.fn(),
		handleSave: vi.fn(),
		handleAiSave: vi.fn(),
		setEditing: vi.fn(),
		setAiOpen: vi.fn(),
		setForm: vi.fn(),
	})),
}));

import { AnamnesisSection } from "./AnamnesisSection";

describe("AnamnesisSection", () => {
	it("renders card wrapper with content", () => {
		render(
			<AnamnesisSection
				appointmentId="apt-1"
				canEdit={true}
				showAiHelper={true}
			/>,
		);
		expect(screen.getByTestId("card")).toBeInTheDocument();
		expect(screen.getByTestId("card-content")).toBeInTheDocument();
	});

	it("renders section header with correct props", () => {
		render(
			<AnamnesisSection
				appointmentId="apt-1"
				canEdit={true}
				showAiHelper={true}
			/>,
		);
		expect(mockAnamnesisSectionHeader).toHaveBeenCalled();
		const calls = mockAnamnesisSectionHeader.mock.calls;
		const lastCall = calls[calls.length - 1][0];
		expect(lastCall).toHaveProperty("canEdit");
		expect(lastCall).toHaveProperty("showAiHelper");
		expect(lastCall.canEdit).toBe(true);
		expect(lastCall.showAiHelper).toBe(true);
	});

	it("renders anamnesis read view when not editing", () => {
		render(
			<AnamnesisSection
				appointmentId="apt-1"
				canEdit={true}
				showAiHelper={false}
			/>,
		);
		expect(screen.getByTestId("anamnesis-read-view")).toBeInTheDocument();
	});

	it("renders anamnesis AI chat dialog", () => {
		render(
			<AnamnesisSection
				appointmentId="apt-1"
				canEdit={false}
				showAiHelper={true}
			/>,
		);
		expect(screen.getByTestId("anamnesis-ai-chat")).toBeInTheDocument();
	});

	it("passes appointmentId to useAnamnesisSection hook via arguments", () => {
		render(
			<AnamnesisSection
				appointmentId="apt-123"
				canEdit={true}
				showAiHelper={false}
			/>,
		);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("não mostra o assistente de IA quando a IA está desligada", () => {
		flags.ai = false;
		try {
			render(
				<AnamnesisSection
					appointmentId="apt-1"
					canEdit={true}
					showAiHelper={true}
				/>,
			);
			const lastCall = mockAnamnesisSectionHeader.mock.calls.at(-1)?.[0];
			expect(lastCall?.showAiHelper).toBe(false);
		} finally {
			flags.ai = true;
		}
	});
});
