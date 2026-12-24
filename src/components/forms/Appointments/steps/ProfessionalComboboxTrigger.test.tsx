import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	ChevronsUpDown: () => <div data-testid="chevrons-icon" />,
	Search: () => <div data-testid="search-icon" />,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		...props
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		[key: string]: unknown;
	}) => (
		<button disabled={disabled} {...props} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/avatar", () => ({
	Avatar: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="avatar">{children}</div>
	),
	AvatarFallback: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="avatar-fallback">{children}</div>
	),
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (..._args: unknown[]) => "",
}));

vi.mock("@/lib/utils/get-initials", () => ({
	getInitials: (name: string) => name.charAt(0).toUpperCase(),
}));

vi.mock("@/utils/constants/profession-specialties", () => ({
	SPECIALTY_LABELS: {
		CARDIOLOGIST: "Cardiologista",
		DENTIST: "Dentista",
	},
}));

import type { ProfessionalResponse } from "@/features/professionals";
import { ProfessionalComboboxTrigger } from "./ProfessionalComboboxTrigger";

describe("ProfessionalComboboxTrigger", () => {
	it("renders search placeholder when no professional selected", () => {
		render(
			<ProfessionalComboboxTrigger
				selected={null}
				open={false}
				disabled={false}
				hasValue={false}
			/>,
		);
		expect(screen.getByText("Buscar profissional...")).toBeInTheDocument();
		expect(screen.getByTestId("search-icon")).toBeInTheDocument();
	});

	it("renders selected professional name and specialty", () => {
		const prof: ProfessionalResponse = {
			id: "prof-1",
			name: "Dr. Silva",
			email: "silva@email.com",
			specialty: "CARDIOLOGIST",
			imageUrl: null,
			bio: null,
			rating: 4.5,
			ratingCount: 10,
			isAvailable: true,
			certificateCount: 0,
			educationCount: 0,
		};
		render(
			<ProfessionalComboboxTrigger
				selected={prof}
				open={false}
				disabled={false}
				hasValue={true}
			/>,
		);
		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
		expect(screen.getByText("Cardiologista")).toBeInTheDocument();
	});

	it("disables button when disabled prop is true", () => {
		const prof: ProfessionalResponse = {
			id: "prof-1",
			name: "Dr. Silva",
			email: "silva@email.com",
			specialty: "CARDIOLOGIST",
			imageUrl: null,
			bio: null,
			rating: 4.5,
			ratingCount: 10,
			isAvailable: true,
			certificateCount: 0,
			educationCount: 0,
		};
		render(
			<ProfessionalComboboxTrigger
				selected={prof}
				open={true}
				disabled={true}
				hasValue={true}
			/>,
		);
		const button = screen.getByRole("combobox");
		expect(button).toBeDisabled();
	});

	it("renders avatar with professional initials", () => {
		const prof: ProfessionalResponse = {
			id: "prof-1",
			name: "João Pedro",
			email: "joao@email.com",
			specialty: "DENTIST",
			imageUrl: null,
			bio: null,
			rating: 4.0,
			ratingCount: 5,
			isAvailable: false,
			certificateCount: 1,
			educationCount: 2,
		};
		render(
			<ProfessionalComboboxTrigger
				selected={prof}
				open={false}
				disabled={false}
				hasValue={true}
			/>,
		);
		expect(screen.getByTestId("avatar")).toBeInTheDocument();
		expect(screen.getByTestId("avatar-fallback")).toBeInTheDocument();
	});

	it("displays chevrons-up-down icon", () => {
		render(
			<ProfessionalComboboxTrigger
				selected={null}
				open={false}
				disabled={false}
				hasValue={false}
			/>,
		);
		expect(screen.getByTestId("chevrons-icon")).toBeInTheDocument();
	});
});
