import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ReferralStatsResponse } from "@/features/billing";
import { ReferralStatsCard } from "./ReferralStatsCard";

describe("ReferralStatsCard", () => {
	const stats: ReferralStatsResponse = {
		code: "ABC123",
		totalReferred: 10,
		pendingCommissions: 3,
		availableCommissions: 7,
		pendingBalance: 150,
		availableBalance: 350,
	};

	it("renderiza os rotulos de todas as estatisticas", () => {
		render(<ReferralStatsCard stats={stats} />);

		expect(screen.getByText("Total Indicados")).toBeInTheDocument();
		expect(screen.getByText("Comissões Pendentes")).toBeInTheDocument();
		expect(screen.getByText("Comissões Disponíveis")).toBeInTheDocument();
		expect(screen.getByText("Saldo Disponível")).toBeInTheDocument();
	});

	it("renderiza os valores numericos corretamente", () => {
		render(<ReferralStatsCard stats={stats} />);

		expect(screen.getByText("10")).toBeInTheDocument();
		expect(screen.getByText("3")).toBeInTheDocument();
		expect(screen.getByText("7")).toBeInTheDocument();
	});

	it("formata o saldo disponivel como moeda BRL", () => {
		render(<ReferralStatsCard stats={stats} />);

		expect(screen.getByText(/R\$/)).toBeInTheDocument();
	});
});
