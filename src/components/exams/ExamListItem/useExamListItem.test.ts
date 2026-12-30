import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/exams/hooks", () => ({
	useUploadExamResult: vi.fn(),
	useReviewExam: vi.fn(),
}));
vi.mock("./use-cancel-exam-scheduling", () => ({
	useCancelExamScheduling: vi.fn(),
}));
vi.mock("sonner", () => ({
	toast: { success: vi.fn(), error: vi.fn() },
}));

import { useReviewExam, useUploadExamResult } from "@/components/exams/hooks";
import type { ExamRequestResponse } from "@/features/exams";
import { useCancelExamScheduling } from "./use-cancel-exam-scheduling";
import { useExamListItem } from "./useExamListItem";

const exam = { id: "exam-1", status: "PENDING" } as ExamRequestResponse;
const upload = vi.fn();

beforeEach(() => {
	vi.clearAllMocks();
	vi.mocked(useUploadExamResult).mockReturnValue({
		mutateAsync: upload,
	} as never);
	vi.mocked(useReviewExam).mockReturnValue({ mutateAsync: vi.fn() } as never);
	vi.mocked(useCancelExamScheduling).mockReturnValue({
		mutateAsync: vi.fn(),
		isPending: false,
	} as never);
});

describe("useExamListItem.handleUpload", () => {
	it("limpa o valor do input após ler o arquivo, para permitir reenviar o mesmo arquivo", async () => {
		upload.mockRejectedValueOnce(new Error("falhou"));
		const { result } = renderHook(() => useExamListItem(exam));
		const file = new File(["x"], "resultado.pdf", { type: "application/pdf" });
		const target = { files: [file], value: "C:\\fakepath\\resultado.pdf" };

		await result.current.handleUpload({
			target,
		} as unknown as React.ChangeEvent<HTMLInputElement>);

		expect(upload).toHaveBeenCalledWith({ examId: "exam-1", file });
		expect(target.value).toBe("");
	});
});
