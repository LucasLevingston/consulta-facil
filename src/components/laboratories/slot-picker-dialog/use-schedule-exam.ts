"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { examLabKeys, examRequestKeys } from "@/components/exams/hooks";
import { examsRepository } from "@/features/exams";

export function useScheduleExam() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: examsRepository.scheduleExam,
		onSuccess: (_data, variables) => {
			queryClient.invalidateQueries({ queryKey: examRequestKeys.all });
			queryClient.invalidateQueries({
				queryKey: examLabKeys.slots(
					variables.examLabId,
					variables.scheduledDate,
				),
			});
		},
	});
}
