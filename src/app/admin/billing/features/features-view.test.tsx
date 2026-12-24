import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Plus: () => null,
	Tag: () => null,
}));

vi.mock("@/components/admin/billing/FeaturesTable", () => ({
	FeaturesTable: ({
		features,
		_handleDelete,
		_deleting,
	}: {
		features: Array<{ id: string; key: string; name: string }>;
		handleDelete: (id: string) => void;
		deleting: boolean;
	}) => (
		<div data-testid="features-table">
			{features.map((f) => (
				<div key={f.id} data-testid={`feature-${f.id}`}>
					{f.key} - {f.name}
				</div>
			))}
		</div>
	),
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		count,
		countLabel,
		icon: _icon,
	}: {
		title: string;
		description: string;
		count: number;
		countLabel: string;
		icon: unknown;
	}) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			{count && <span data-testid="feature-count">{count}</span>}
			{countLabel && <span>{countLabel}</span>}
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
	}: {
		onClick?: () => void;
		disabled: boolean;
		children: React.ReactNode;
	}) => (
		<button
			type="button"
			onClick={onClick}
			disabled={disabled}
			data-testid="add-feature-btn"
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		id,
		placeholder,
		value,
		onChange,
	}: {
		id: string;
		placeholder: string;
		value: string;
		onChange: (e: { target: { value: string } }) => void;
	}) => (
		<input
			id={id}
			type="text"
			placeholder={placeholder}
			value={value}
			onChange={onChange}
			data-testid={`input-${id}`}
		/>
	),
}));

vi.mock("./use-billing-features-page", () => ({
	useBillingFeaturesPage: vi.fn(),
}));

import { AdminFeaturesView } from "./features-view";
import { useBillingFeaturesPage } from "./use-billing-features-page";

const mockUseBillingFeaturesPage = vi.mocked(useBillingFeaturesPage);

describe("AdminFeaturesView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders suspense boundary", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders page header with title", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByText("Features")).toBeInTheDocument();
	});

	it("renders page header with description", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(
			screen.getByText("Recursos disponíveis nos planos de assinatura."),
		).toBeInTheDocument();
	});

	it("renders feature key input field", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("input-feature-key")).toBeInTheDocument();
		expect(screen.getByTestId("input-feature-key")).toHaveAttribute(
			"placeholder",
			"CONSULTATIONS",
		);
	});

	it("renders feature name input field", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("input-feature-name")).toBeInTheDocument();
		expect(screen.getByTestId("input-feature-name")).toHaveAttribute(
			"placeholder",
			"Consultas mensais",
		);
	});

	it("renders add feature button", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("add-feature-btn")).toBeInTheDocument();
	});

	it("disables add button when key is empty", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "Feature Name",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("add-feature-btn")).toBeDisabled();
	});

	it("disables add button when name is empty", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "FEATURE_KEY",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("add-feature-btn")).toBeDisabled();
	});

	it("disables add button when creating", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "FEATURE_KEY",
			setNewKey: vi.fn(),
			newName: "Feature Name",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: true,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("add-feature-btn")).toBeDisabled();
	});

	it("enables add button when both fields are filled", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "FEATURE_KEY",
			setNewKey: vi.fn(),
			newName: "Feature Name",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("add-feature-btn")).not.toBeDisabled();
	});

	it("calls handleCreate when add button is clicked", async () => {
		const handleCreate = vi.fn();
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "FEATURE_KEY",
			setNewKey: vi.fn(),
			newName: "Feature Name",
			setNewName: vi.fn(),
			handleCreate,
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		const user = userEvent.setup();
		render(<AdminFeaturesView />);

		const addButton = screen.getByTestId("add-feature-btn");
		await user.click(addButton);

		expect(handleCreate).toHaveBeenCalled();
	});

	it("renders features table", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("features-table")).toBeInTheDocument();
	});

	it("displays features count in header", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [
				{ id: "1", key: "FEATURE_A", name: "Feature A" },
				{ id: "2", key: "FEATURE_B", name: "Feature B" },
				{ id: "3", key: "FEATURE_C", name: "Feature C" },
			],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("feature-count")).toHaveTextContent("3");
	});

	it("renders form labels correctly", () => {
		mockUseBillingFeaturesPage.mockReturnValue({
			features: [],
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByLabelText("Chave")).toBeInTheDocument();
		expect(screen.getByLabelText("Nome")).toBeInTheDocument();
	});

	it("passes features to features table", () => {
		const features = [
			{ id: "1", key: "CONSULTATIONS", name: "Consultas" },
			{ id: "2", key: "EXAMS", name: "Exames" },
		];

		mockUseBillingFeaturesPage.mockReturnValue({
			features,
			newKey: "",
			setNewKey: vi.fn(),
			newName: "",
			setNewName: vi.fn(),
			handleCreate: vi.fn(),
			handleDelete: vi.fn(),
			creating: false,
			deleting: false,
		} as never);

		render(<AdminFeaturesView />);

		expect(screen.getByTestId("feature-1")).toBeInTheDocument();
		expect(screen.getByTestId("feature-2")).toBeInTheDocument();
	});
});
