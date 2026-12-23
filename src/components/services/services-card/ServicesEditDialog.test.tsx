import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./ServiceForm", () => ({
	ServiceForm: () => <div>ServiceForm</div>,
}));

import { ServicesEditDialog } from "./ServicesEditDialog";

const service = { id: "1", name: "Consulta" } as any;

describe("ServicesEditDialog", () => {
	it("renders nothing when closed", () => {
		render(
			<ServicesEditDialog
				editing={service}
				open={false}
				onOpenChange={vi.fn()}
				onClose={vi.fn()}
			/>,
		);
		expect(screen.queryByText("Editar serviço")).not.toBeInTheDocument();
	});

	it("renders dialog title when open with editing", () => {
		render(
			<ServicesEditDialog
				editing={service}
				open={true}
				onOpenChange={vi.fn()}
				onClose={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("heading", { name: "Editar serviço" }),
		).toBeInTheDocument();
	});

	it("renders ServiceForm when open with editing", () => {
		render(
			<ServicesEditDialog
				editing={service}
				open={true}
				onOpenChange={vi.fn()}
				onClose={vi.fn()}
			/>,
		);
		expect(screen.getByText("ServiceForm")).toBeInTheDocument();
	});

	it("renders nothing when editing is null even if open", () => {
		render(
			<ServicesEditDialog
				editing={null}
				open={true}
				onOpenChange={vi.fn()}
				onClose={vi.fn()}
			/>,
		);
		expect(screen.queryByText("Editar serviço")).not.toBeInTheDocument();
	});
});
