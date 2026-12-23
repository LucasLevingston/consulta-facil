import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AuthMobileLogo from "./AuthMobileLogo";

describe("AuthMobileLogo", () => {
	it("renders brand name", () => {
		render(<AuthMobileLogo />);
		expect(screen.getByText("Saúde Fácil")).toBeInTheDocument();
	});
});
