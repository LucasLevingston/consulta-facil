import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
	}: {
		href: string;
		children: React.ReactNode;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("lucide-react", () => ({
	Building2: () => null,
	MapPin: () => null,
	Phone: () => null,
	Monitor: () => null,
}));

import { ClinicDetailHeader } from "./ClinicDetailHeader";
import type { ClinicDetailHeaderProps } from "./ClinicDetailHeader.types";

describe("ClinicDetailHeader", () => {
	const baseProps: ClinicDetailHeaderProps = {
		clinic: {
			name: "Clínica Vida Saúde",
			city: "João Pessoa",
			state: "PB",
			phone: "(83) 3333-3333",
			status: "ACTIVE",
		},
		clinicId: "clinic-1",
		isOwner: false,
		isAdmin: false,
		hasMembership: false,
	};

	it("renders clinic name", () => {
		render(<ClinicDetailHeader {...baseProps} />);
		expect(
			screen.getByRole("heading", { name: "Clínica Vida Saúde" }),
		).toBeInTheDocument();
	});

	it("renders city and state", () => {
		render(<ClinicDetailHeader {...baseProps} />);
		expect(screen.getByText(/João Pessoa.*PB/)).toBeInTheDocument();
	});

	it("renders 'Ativa' badge when status is ACTIVE", () => {
		render(<ClinicDetailHeader {...baseProps} />);
		expect(screen.getByText("Ativa")).toBeInTheDocument();
	});

	it("shows 'Proprietário' badge when isOwner=true", () => {
		render(<ClinicDetailHeader {...baseProps} isOwner={true} />);
		expect(screen.getByText("Proprietário")).toBeInTheDocument();
	});

	it("shows 'Membro' badge when hasMembership=true and not owner", () => {
		render(
			<ClinicDetailHeader
				{...baseProps}
				hasMembership={true}
				isOwner={false}
			/>,
		);
		expect(screen.getByText("Membro")).toBeInTheDocument();
	});
});
