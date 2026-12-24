import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("lucide-react", () => ({
	UserPlus: ({ className }: { className: string }) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img
			src="user-plus"
			alt=""
			className={className}
			data-testid="user-plus-icon"
		/>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		className,
		disabled,
		onClick,
		size,
	}: {
		children: React.ReactNode;
		className?: string;
		disabled?: boolean;
		onClick?: () => void;
		size?: string;
	}) => (
		<button
			type="button"
			className={className}
			disabled={disabled}
			onClick={onClick}
			data-size={size}
		>
			{children}
		</button>
	),
}));

vi.mock("./ClinicMemberCard", () => ({
	ClinicMemberCard: ({
		member,
		isManager,
	}: {
		member: { professionalName: string; professionalProfileId: string };
		isManager: boolean;
	}) => (
		<div data-testid={`member-card-${member.professionalProfileId}`}>
			{member.professionalName} {isManager ? "(Manager)" : ""}
		</div>
	),
}));

vi.mock("./ClinicMembersInviteDialog", () => ({
	ClinicMembersInviteDialog: ({
		open,
		onOpenChange,
	}: {
		open: boolean;
		onOpenChange: (open: boolean) => void;
	}) =>
		open && (
			<button
				type="button"
				data-testid="invite-dialog"
				onClick={() => onOpenChange(false)}
			>
				Invite Dialog
			</button>
		),
}));

vi.mock("./use-remove-clinic-member", () => ({
	useRemoveClinicMember: vi.fn(() => ({
		mutate: vi.fn(),
		isPending: false,
	})),
}));

import { ClinicMembersTab } from "./ClinicMembersTab";
import { useRemoveClinicMember } from "./use-remove-clinic-member";

const mockUseRemoveClinicMember = vi.mocked(useRemoveClinicMember);

describe("ClinicMembersTab", () => {
	const mockClinic = {
		id: "clinic-1",
		name: "Clinic Test",
		ownerId: "user-1",
		members: [
			{
				professionalProfileId: "prof-1",
				professionalName: "Dr. Silva",
				role: "PROFESSIONAL" as const,
			},
			{
				professionalProfileId: "prof-2",
				professionalName: "Dr. Santos",
				role: "PROFESSIONAL" as const,
			},
		],
	};

	beforeEach(() => {
		vi.clearAllMocks();
		mockUseRemoveClinicMember.mockReturnValue({
			mutate: vi.fn(),
			isPending: false,
		} as never);
	});

	it("renders invite button when is manager", () => {
		render(
			<ClinicMembersTab
				clinic={mockClinic}
				isManager={true}
				currentUserId="user-1"
			/>,
		);

		expect(
			screen.getByRole("button", { name: /Convidar profissional/i }),
		).toBeInTheDocument();
		expect(screen.getByTestId("user-plus-icon")).toBeInTheDocument();
	});

	it("does not render invite button when not manager", () => {
		render(
			<ClinicMembersTab
				clinic={mockClinic}
				isManager={false}
				currentUserId="user-1"
			/>,
		);

		expect(
			screen.queryByRole("button", { name: /Convidar profissional/i }),
		).not.toBeInTheDocument();
	});

	it("displays all clinic members", () => {
		render(
			<ClinicMembersTab
				clinic={mockClinic}
				isManager={true}
				currentUserId="user-1"
			/>,
		);

		expect(screen.getByTestId("member-card-prof-1")).toBeInTheDocument();
		expect(screen.getByTestId("member-card-prof-2")).toBeInTheDocument();
	});

	it("displays empty state when no members", () => {
		const clinicNoMembers = { ...mockClinic, members: [] };
		render(
			<ClinicMembersTab
				clinic={clinicNoMembers}
				isManager={true}
				currentUserId="user-1"
			/>,
		);

		expect(
			screen.getByText(/Nenhum profissional cadastrado/),
		).toBeInTheDocument();
	});

	it("displays empty state when members is null", () => {
		const clinicNullMembers = { ...mockClinic, members: null };
		render(
			<ClinicMembersTab
				clinic={clinicNullMembers}
				isManager={true}
				currentUserId="user-1"
			/>,
		);

		expect(
			screen.getByText(/Nenhum profissional cadastrado/),
		).toBeInTheDocument();
	});

	it("opens invite dialog when invite button is clicked", async () => {
		const user = userEvent.setup();
		render(
			<ClinicMembersTab
				clinic={mockClinic}
				isManager={true}
				currentUserId="user-1"
			/>,
		);

		const inviteButton = screen.getByRole("button", {
			name: /Convidar profissional/i,
		});
		await user.click(inviteButton);

		expect(screen.getByTestId("invite-dialog")).toBeInTheDocument();
	});

	it("displays member cards with manager flag when is manager", () => {
		render(
			<ClinicMembersTab
				clinic={mockClinic}
				isManager={true}
				currentUserId="user-1"
			/>,
		);

		expect(screen.getByText(/Dr. Silva \(Manager\)/)).toBeInTheDocument();
	});

	it("displays member cards without manager flag when not manager", () => {
		render(
			<ClinicMembersTab
				clinic={mockClinic}
				isManager={false}
				currentUserId="user-1"
			/>,
		);

		expect(screen.getByTestId("member-card-prof-1")).toBeInTheDocument();
		expect(screen.queryByText(/\(Manager\)/)).not.toBeInTheDocument();
	});

	it("renders grid layout for members", () => {
		const { container } = render(
			<ClinicMembersTab
				clinic={mockClinic}
				isManager={true}
				currentUserId="user-1"
			/>,
		);

		const grid = container.querySelector(".grid");
		expect(grid).toBeInTheDocument();
		expect(grid).toHaveClass("gap-3", "sm:grid-cols-2");
	});

	it("renders both members in layout", () => {
		render(
			<ClinicMembersTab
				clinic={mockClinic}
				isManager={true}
				currentUserId="user-1"
			/>,
		);

		expect(screen.getByTestId("member-card-prof-1")).toBeInTheDocument();
		expect(screen.getByTestId("member-card-prof-2")).toBeInTheDocument();
	});
});
