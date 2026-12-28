import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "./tooltip";

describe("Tooltip", () => {
	it("mostra o gatilho e o conteúdo quando aberto", () => {
		render(
			<TooltipProvider>
				<Tooltip open>
					<TooltipTrigger>Abrir</TooltipTrigger>
					<TooltipContent>Ajuda</TooltipContent>
				</Tooltip>
			</TooltipProvider>,
		);
		expect(screen.getByRole("button", { name: "Abrir" })).toBeInTheDocument();
		expect(screen.getByRole("tooltip")).toHaveTextContent("Ajuda");
	});
});
