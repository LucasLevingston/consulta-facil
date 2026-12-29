import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	ArrowLeft: () => null,
	UserRound: () => null,
}));

vi.mock("next/link", () => ({
	default: ({
		children,
		href,
	}: {
		children: React.ReactNode;
		href: string;
	}) => <a href={href}>{children}</a>,
}));

vi.mock("next/navigation", () => ({
	useRouter: () => ({
		replace: vi.fn(),
	}),
	useSearchParams: () => new URLSearchParams(),
}));

vi.mock("@/components/appointments/hooks", () => ({
	usePatientAppointments: vi.fn(),
}));

vi.mock("@/components/patients/hooks", () => ({
	useMedicalRecords: vi.fn(),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, ...props }: { children: React.ReactNode }) => (
		<button type="button" {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/skeleton", () => ({
	Skeleton: ({ className }: { className?: string }) => (
		<div data-testid="skeleton" className={className} />
	),
}));

vi.mock(
	"@/components/patients/detail/PatientDetailContent/PatientDetailTabs",
	() => ({
		PatientDetailTabs: () => <div data-testid="patient-detail-tabs" />,
	}),
);

vi.mock(
	"@/components/patients/detail/PatientDetailContent/PatientProfileCard",
	() => ({
		PatientProfileCard: () => <div data-testid="patient-profile-card" />,
	}),
);

vi.mock(
	"@/components/patients/detail/PatientDetailContent/PatientScoreCard",
	() => ({
		PatientScoreCard: () => <div data-testid="patient-score-card" />,
	}),
);

vi.mock(
	"@/components/patients/detail/PatientDetailContent/use-patient-profile",
	() => ({
		usePatientProfile: vi.fn(),
	}),
);

import { usePatientAppointments } from "@/components/appointments/hooks";
import { usePatientProfile } from "@/components/patients/detail/PatientDetailContent/use-patient-profile";
import { useMedicalRecords } from "@/components/patients/hooks";
import { PatientDetailContent } from "./PatientDetailContent";

describe("PatientDetailContent", () => {
	it("renders loading skeletons while fetching data", () => {
		const mockUsePatientProfile = usePatientProfile as unknown as ReturnType<
			typeof vi.fn
		>;
		const mockUsePatientAppointments =
			usePatientAppointments as unknown as ReturnType<typeof vi.fn>;
		const mockUseMedicalRecords = useMedicalRecords as unknown as ReturnType<
			typeof vi.fn
		>;

		mockUsePatientProfile.mockReturnValue({
			data: undefined,
			isLoading: true,
		});
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: true,
		});
		mockUseMedicalRecords.mockReturnValue({
			data: undefined,
			isLoading: true,
		});

		render(<PatientDetailContent id="patient-123" />);
		const skeletons = screen.getAllByTestId("skeleton");
		expect(skeletons.length).toBeGreaterThan(0);
	});

	it("renders not found message when patient data is null", () => {
		const mockUsePatientProfile = usePatientProfile as unknown as ReturnType<
			typeof vi.fn
		>;
		const mockUsePatientAppointments =
			usePatientAppointments as unknown as ReturnType<typeof vi.fn>;
		const mockUseMedicalRecords = useMedicalRecords as unknown as ReturnType<
			typeof vi.fn
		>;

		mockUsePatientProfile.mockReturnValue({
			data: null,
			isLoading: false,
		});
		mockUsePatientAppointments.mockReturnValue({
			data: undefined,
			isLoading: false,
		});
		mockUseMedicalRecords.mockReturnValue({
			data: undefined,
			isLoading: false,
		});

		render(<PatientDetailContent id="patient-123" />);
		expect(screen.getByText("Paciente não encontrado")).toBeInTheDocument();
		expect(
			screen.getByText(
				"O paciente que você está procurando não existe ou foi removido.",
			),
		).toBeInTheDocument();
	});

	it("renders patient profile card when data is loaded", () => {
		const mockUsePatientProfile = usePatientProfile as unknown as ReturnType<
			typeof vi.fn
		>;
		const mockUsePatientAppointments =
			usePatientAppointments as unknown as ReturnType<typeof vi.fn>;
		const mockUseMedicalRecords = useMedicalRecords as unknown as ReturnType<
			typeof vi.fn
		>;

		mockUsePatientProfile.mockReturnValue({
			data: { name: "John Doe", id: "patient-123" },
			isLoading: false,
		});
		mockUsePatientAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
		});
		mockUseMedicalRecords.mockReturnValue({
			data: undefined,
			isLoading: false,
		});

		render(<PatientDetailContent id="patient-123" />);
		expect(screen.getByTestId("patient-profile-card")).toBeInTheDocument();
	});

	it("renders back to patients link", () => {
		const mockUsePatientProfile = usePatientProfile as unknown as ReturnType<
			typeof vi.fn
		>;
		const mockUsePatientAppointments =
			usePatientAppointments as unknown as ReturnType<typeof vi.fn>;
		const mockUseMedicalRecords = useMedicalRecords as unknown as ReturnType<
			typeof vi.fn
		>;

		mockUsePatientProfile.mockReturnValue({
			data: { name: "John Doe", id: "patient-123" },
			isLoading: false,
		});
		mockUsePatientAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
		});
		mockUseMedicalRecords.mockReturnValue({
			data: undefined,
			isLoading: false,
		});

		render(<PatientDetailContent id="patient-123" />);
		expect(
			screen.getByRole("link", { name: /Voltar para pacientes/ }),
		).toHaveAttribute("href", "/dashboard/patients");
	});

	it("renders patient detail tabs and score card", () => {
		const mockUsePatientProfile = usePatientProfile as unknown as ReturnType<
			typeof vi.fn
		>;
		const mockUsePatientAppointments =
			usePatientAppointments as unknown as ReturnType<typeof vi.fn>;
		const mockUseMedicalRecords = useMedicalRecords as unknown as ReturnType<
			typeof vi.fn
		>;

		mockUsePatientProfile.mockReturnValue({
			data: { name: "John Doe", id: "patient-123" },
			isLoading: false,
		});
		mockUsePatientAppointments.mockReturnValue({
			data: { content: [] },
			isLoading: false,
		});
		mockUseMedicalRecords.mockReturnValue({
			data: undefined,
			isLoading: false,
		});

		render(<PatientDetailContent id="patient-123" />);
		expect(screen.getByTestId("patient-detail-tabs")).toBeInTheDocument();
		expect(screen.getByTestId("patient-score-card")).toBeInTheDocument();
	});
});

describe("PatientDetailContent when a request fails", () => {
	it("says so instead of showing an empty record", () => {
		vi.mocked(usePatientProfile).mockReturnValue({
			data: { name: "Paciente Teste" },
		} as never);
		vi.mocked(usePatientAppointments).mockReturnValue({
			data: undefined,
		} as never);
		vi.mocked(useMedicalRecords).mockReturnValue({
			isError: true,
			error: { response: { status: 500 } },
			refetch: vi.fn(),
		} as never);
		render(<PatientDetailContent id="p-1" />);
		expect(
			screen.getByText("Não foi possível carregar os dados do paciente."),
		).toBeInTheDocument();
		expect(screen.queryByTestId("patient-detail-tabs")).toBeNull();
	});
});
