import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AuthLeftPanel from "./AuthLeftPanel";

describe("AuthLeftPanel", () => {
	it("renders the panel container", () => {
		const { container } = render(<AuthLeftPanel />);

		// The main panel should be rendered - check for bg-primary
		const panel = container.querySelector("[class*='bg-primary']");
		expect(panel).toBeInTheDocument();
	});

	it("displays the main heading", () => {
		render(<AuthLeftPanel />);

		expect(
			screen.getByRole("heading", { name: /Saúde conectada/ }),
		).toBeInTheDocument();
	});

	it("displays the subtitle", () => {
		render(<AuthLeftPanel />);

		expect(
			screen.getByText(/Gerencie consultas, pacientes e prontuários/),
		).toBeInTheDocument();
	});

	it("displays three statistics", () => {
		render(<AuthLeftPanel />);

		expect(screen.getByText("10k+")).toBeInTheDocument();
		expect(screen.getByText("Consultas")).toBeInTheDocument();

		expect(screen.getByText("500+")).toBeInTheDocument();
		expect(screen.getByText("Profissionais")).toBeInTheDocument();

		expect(screen.getByText("98%")).toBeInTheDocument();
		expect(screen.getByText("Satisfação")).toBeInTheDocument();
	});

	it("displays the inspirational quote", () => {
		render(<AuthLeftPanel />);

		expect(screen.getByText(/A saúde é o maior bem/)).toBeInTheDocument();
	});
});
