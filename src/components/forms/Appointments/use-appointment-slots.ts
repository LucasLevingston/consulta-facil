"use client";

import { format, setHours, setMinutes } from "date-fns";
import { useMemo } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { ProfessionalScheduleResponse } from "@/features/schedule";
import type { AppointmentFormValues } from "@/lib/schemas/appointment/appointment-form.schema";
import type { DayOfWeek } from "@/lib/schemas/schedule/days-of-week.schema";
import type { TimeSlot } from "@/lib/types/time-slot";
import { computeSlots } from "@/lib/utils/compute-slots";
import { getBusySlotLabels } from "@/lib/utils/get-busy-slot-labels";
import { getFortalezaClock } from "@/lib/utils/get-fortaleza-clock";
import { getPastSlotLabels } from "@/lib/utils/get-past-slot-labels";
import { JS_DAY_TO_DOW } from "@/utils/constants/day-to-dow";
import { useProfessionalBusySlots } from "./use-professional-busy-slots";

interface UseAppointmentSlotsProps {
	professionalId: string;
	selectedDate: Date | undefined;
	selectedService: { durationMinutes?: number } | undefined;
	scheduleList: ProfessionalScheduleResponse[];
	scheduleLoading: boolean;
	form: UseFormReturn<AppointmentFormValues>;
	setSelectedTime: (t: string) => void;
}

export function useAppointmentSlots({
	professionalId,
	selectedDate,
	selectedService,
	scheduleList,
	scheduleLoading,
	form,
	setSelectedTime,
}: UseAppointmentSlotsProps) {
	const {
		data: busySlots = [],
		isLoading: busySlotsLoading,
		isError: busySlotsError,
	} = useProfessionalBusySlots(professionalId, selectedDate);
	const daySchedule = useMemo<ProfessionalScheduleResponse | undefined>(() => {
		if (!selectedDate) return undefined;
		const dow = JS_DAY_TO_DOW[selectedDate.getDay()];
		return scheduleList.find((s) => s.dayOfWeek === dow && s.isActive);
	}, [selectedDate, scheduleList]);
	const activeDaySet = useMemo<Set<DayOfWeek>>(
		() =>
			new Set(
				scheduleList
					.filter((s) => s.isActive)
					.map((s) => s.dayOfWeek as DayOfWeek),
			),
		[scheduleList],
	);
	const availableSlots = useMemo<TimeSlot[]>(() => {
		if (!daySchedule) return [];
		return computeSlots(daySchedule, selectedService?.durationMinutes);
	}, [daySchedule, selectedService]);
	const bookedTimesForDate = useMemo<Set<string>>(() => {
		const slotDuration =
			selectedService?.durationMinutes ??
			daySchedule?.consultationDurationMinutes ??
			0;
		return new Set([
			...getBusySlotLabels(
				availableSlots,
				busySlots,
				slotDuration,
				daySchedule?.breakBetweenConsultationsMinutes ?? 0,
			),
			...getPastSlotLabels(availableSlots, selectedDate),
		]);
	}, [availableSlots, busySlots, daySchedule, selectedService, selectedDate]);
	const isQueueMode =
		!!professionalId && !scheduleLoading && scheduleList.length === 0;
	const isDayDisabled = (date: Date): boolean => {
		if (format(date, "yyyy-MM-dd") < getFortalezaClock().ymd) return true;
		if (scheduleList.length === 0) return false;
		const dow = JS_DAY_TO_DOW[date.getDay()];
		return !activeDaySet.has(dow);
	};
	const handleTimeSelect = (slot: TimeSlot) => {
		setSelectedTime(slot.label);
		const base = selectedDate ?? new Date();
		form.setValue(
			"scheduledAt",
			setMinutes(setHours(base, slot.hours), slot.minutes),
		);
	};
	return {
		bookedTimesForDate,
		availableSlots,
		isQueueMode,
		isDayDisabled,
		handleTimeSelect,
		busySlotsLoading,
		busySlotsError,
	};
}
