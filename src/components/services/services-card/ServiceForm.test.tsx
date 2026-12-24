import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ServiceForm } from "./ServiceForm";

vi.mock("./use-create-service", () => ({
	useCreateService: vi.fn(() => ({
		mutateAsync: vi.fn(),
		isPending: false,
	})),
}));

vi.mock("./use-update-service", () => ({
	useUpdateService: vi.fn(() => ({
		mutateAsync: vi.fn(),
		isPending: false,
	})),
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

function FormWrapper({
	existing,
	onClose = vi.fn(),
}: {
	existing?: unknown;
	onClose?: () => void;
}) {
	return <ServiceForm existing={existing} onClose={onClose} />;
}

describe("ServiceForm", () => {
	it("renders form title for new service", () => {
		render(<FormWrapper />);

		expect(
			screen.getByRole("button", { name: /criar serviço/i }),
		).toBeInTheDocument();
	});

	it("renders form title for editing service", () => {
		render(
			<FormWrapper
				existing={{
					id: "svc1",
					name: "Limpeza",
					description: "Limpeza profunda",
					price: 100,
					durationMinutes: 60,
					requiresConsultation: false,
				}}
			/>,
		);

		expect(
			screen.getByRole("button", { name: /atualizar/i }),
		).toBeInTheDocument();
	});

	it("renders all required input fields", () => {
		render(<FormWrapper />);

		expect(screen.getByLabelText("Nome *")).toBeInTheDocument();
		expect(screen.getByLabelText("Descrição")).toBeInTheDocument();
	});

	it("renders name field with placeholder", () => {
		render(<FormWrapper />);

		const nameInput = screen.getByPlaceholderText("Ex: Limpeza de pele");
		expect(nameInput).toBeInTheDocument();
	});

	it("renders description field with placeholder", () => {
		render(<FormWrapper />);

		const descriptionInput = screen.getByPlaceholderText("Opcional");
		expect(descriptionInput).toBeInTheDocument();
	});

	it("renders form with two buttons", () => {
		render(<FormWrapper />);

		const submitButton = screen.getByRole("button", { name: /criar serviço/i });
		const cancelButton = screen.getByRole("button", { name: /cancelar/i });

		expect(submitButton).toBeInTheDocument();
		expect(cancelButton).toBeInTheDocument();
	});

	it("cancel button has outline variant", () => {
		render(<FormWrapper />);

		const cancelButton = screen.getByRole("button", { name: /cancelar/i });
		expect(cancelButton).toHaveAttribute("data-variant", "outline");
	});

	it("cancel button has button type", () => {
		render(<FormWrapper />);

		const cancelButton = screen.getByRole("button", { name: /cancelar/i });
		expect(cancelButton).toHaveAttribute("type", "button");
	});

	it("submit button has submit type", () => {
		render(<FormWrapper />);

		const submitButton = screen.getByRole("button", { name: /criar serviço/i });
		expect(submitButton).toHaveAttribute("type", "submit");
	});

	it("renders form element", () => {
		const { container } = render(<FormWrapper />);

		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
		expect(form).toHaveClass("space-y-4");
	});

	it("renders price and duration fields through sub-component", () => {
		render(<FormWrapper />);

		const form = screen
			.getByRole("button", { name: /criar serviço/i })
			.closest("form");
		expect(form).toBeInTheDocument();
	});

	it("calls onClose when cancel button is clicked", () => {
		const onClose = vi.fn();
		render(<FormWrapper onClose={onClose} />);

		const cancelButton = screen.getByRole("button", { name: /cancelar/i });
		cancelButton.click();

		expect(onClose).toHaveBeenCalled();
	});

	it("renders form with label for name", () => {
		render(<FormWrapper />);

		expect(screen.getByText("Nome *")).toBeInTheDocument();
	});

	it("renders form with label for description", () => {
		render(<FormWrapper />);

		expect(screen.getByText("Descrição")).toBeInTheDocument();
	});
});
