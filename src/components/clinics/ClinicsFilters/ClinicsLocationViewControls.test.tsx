import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ClinicsLocationViewControls } from "./ClinicsLocationViewControls";

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: any) => <div>{children}</div>,
	SelectTrigger: ({ children }: any) => <div>{children}</div>,
	SelectValue: () => null,
	SelectContent: ({ children }: any) => <div>{children}</div>,
	SelectItem: ({ children }: any) => <div>{children}</div>,
}));

function makeHook(overrides: any = {}) {
	return {
		filterState: { viewMode: "list", ...overrides.filterState },
		location: { radiusKm: 10, locationLoading: false, ...overrides.location },
		options: { radiusOptions: [] },
		derived: { isNearbyMode: false, ...overrides.derived },
		actions: {
			setRadiusKm: vi.fn(),
			clearLocation: vi.fn(),
			requestLocation: vi.fn(),
			setViewMode: vi.fn(),
		},
	} as any;
}

describe("ClinicsLocationViewControls", () => {
	it("renders Perto de mim button when not nearby mode", () => {
		render(<ClinicsLocationViewControls hook={makeHook()} />);
		expect(screen.getByText("Perto de mim")).toBeInTheDocument();
	});

	it("renders nearby badge when in nearby mode", () => {
		render(
			<ClinicsLocationViewControls
				hook={makeHook({ derived: { isNearbyMode: true } })}
			/>,
		);
		expect(screen.getByText(/Perto de você/)).toBeInTheDocument();
	});

	it("calls requestLocation when button clicked", async () => {
		const hook = makeHook();
		render(<ClinicsLocationViewControls hook={hook} />);
		await userEvent.click(screen.getByText("Perto de mim"));
		expect(hook.actions.requestLocation).toHaveBeenCalledOnce();
	});

	it("calls clearLocation when remove nearby button clicked", async () => {
		const hook = makeHook({ derived: { isNearbyMode: true } });
		render(<ClinicsLocationViewControls hook={hook} />);
		await userEvent.click(
			screen.getByRole("button", { name: "Remover localização" }),
		);
		expect(hook.actions.clearLocation).toHaveBeenCalledOnce();
	});

	it("calls setViewMode map when map button clicked", async () => {
		const hook = makeHook();
		render(<ClinicsLocationViewControls hook={hook} />);
		const buttons = screen.getAllByRole("button");
		await userEvent.click(buttons[buttons.length - 1]);
		expect(hook.actions.setViewMode).toHaveBeenCalledWith("map");
	});
});
