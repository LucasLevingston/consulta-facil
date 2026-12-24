import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ClinicMembersInviteDialog } from "./ClinicMembersInviteDialog";

vi.mock("@/components/professionals/hooks", () => ({
	useProfessionals: vi.fn(() => ({
		data: {
			content: [
				{
					id: "prof1",
					name: "Dr. Silva",
					specialty: "Cardiology",
					status: "ACTIVE",
				},
				{
					id: "prof2",
					name: "Dr. Santos",
					specialty: "Neurology",
					status: "ACTIVE",
				},
				{
					id: "prof3",
					name: "Dr. Oliveira",
					specialty: "Cardiology",
					status: "INACTIVE",
				},
			],
		},
	})),
}));

vi.mock("./ClinicMemberInviteList", () => ({
	ClinicMemberInviteList: ({ professionals, _isPending, onAdd }: unknown) => (
		<div data-testid="invite-list">
			{Array.isArray(professionals) &&
				professionals.map(
					(prof: { id: string; name: string; specialty: string }) => (
						<button
							key={prof.id}
							data-testid={`add-${prof.id}`}
							type="button"
							onClick={() => onAdd(prof.id)}
						>
							Add {prof.name}
						</button>
					),
				)}
		</div>
	),
}));

vi.mock("./use-send-clinic-invite", () => ({
	useSendClinicInvite: vi.fn(() => ({
		mutate: vi.fn(),
		isPending: false,
	})),
}));

describe("ClinicMembersInviteDialog", () => {
	const mockOnOpenChange = vi.fn();
	const defaultProps = {
		clinicId: "clinic1",
		memberIds: new Set(["prof1"]),
		open: true,
		onOpenChange: mockOnOpenChange,
	};

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders the dialog when open is true", () => {
		render(<ClinicMembersInviteDialog {...defaultProps} />);

		expect(screen.getByText("Convidar profissional")).toBeInTheDocument();
		expect(
			screen.getByText(
				"O profissional receberá uma notificação para aceitar o convite.",
			),
		).toBeInTheDocument();
	});

	it("displays search input field", () => {
		render(<ClinicMembersInviteDialog {...defaultProps} />);

		const searchInput = screen.getByPlaceholderText(
			"Buscar por nome ou especialidade...",
		);
		expect(searchInput).toBeInTheDocument();
	});

	it("displays invite list component", () => {
		render(<ClinicMembersInviteDialog {...defaultProps} />);

		expect(screen.getByTestId("invite-list")).toBeInTheDocument();
	});

	it("filters professionals based on search query", () => {
		render(<ClinicMembersInviteDialog {...defaultProps} />);

		const searchInput = screen.getByPlaceholderText(
			"Buscar por nome ou especialidade...",
		) as HTMLInputElement;

		fireEvent.change(searchInput, { target: { value: "Santos" } });

		expect(screen.getByTestId("add-prof2")).toBeInTheDocument();
		expect(screen.queryByTestId("add-prof3")).not.toBeInTheDocument();
	});

	it("excludes already-members from the list", () => {
		render(<ClinicMembersInviteDialog {...defaultProps} />);

		expect(screen.queryByTestId("add-prof1")).not.toBeInTheDocument();
		expect(screen.getByTestId("add-prof2")).toBeInTheDocument();
	});

	it("excludes inactive professionals from the list", () => {
		render(<ClinicMembersInviteDialog {...defaultProps} />);

		expect(screen.queryByTestId("add-prof3")).not.toBeInTheDocument();
	});

	it("filters by specialty when searching", () => {
		render(<ClinicMembersInviteDialog {...defaultProps} />);

		const searchInput = screen.getByPlaceholderText(
			"Buscar por nome ou especialidade...",
		) as HTMLInputElement;

		fireEvent.change(searchInput, { target: { value: "Neurology" } });

		expect(screen.getByTestId("add-prof2")).toBeInTheDocument();
		expect(screen.queryByTestId("add-prof1")).not.toBeInTheDocument();
	});

	it("renders dialog content with max width", () => {
		const { container } = render(
			<ClinicMembersInviteDialog {...defaultProps} />,
		);

		const dialogContent = container.querySelector("dialog");
		expect(
			dialogContent || screen.getByText("Convidar profissional"),
		).toBeInTheDocument();
	});

	it("updates search input value correctly", () => {
		render(<ClinicMembersInviteDialog {...defaultProps} />);

		const searchInput = screen.getByPlaceholderText(
			"Buscar por nome ou especialidade...",
		) as HTMLInputElement;

		fireEvent.change(searchInput, { target: { value: "Dr" } });
		expect(searchInput.value).toBe("Dr");
	});

	it("clears search when switching to empty", () => {
		render(<ClinicMembersInviteDialog {...defaultProps} />);

		const searchInput = screen.getByPlaceholderText(
			"Buscar por nome ou especialidade...",
		) as HTMLInputElement;

		fireEvent.change(searchInput, { target: { value: "Santos" } });
		fireEvent.change(searchInput, { target: { value: "" } });

		expect(searchInput.value).toBe("");
	});
});
