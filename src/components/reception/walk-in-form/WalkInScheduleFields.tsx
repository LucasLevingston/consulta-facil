"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { WalkInForm } from "./walk-in-form.types";

export function WalkInScheduleFields({ form }: { form: WalkInForm }) {
	const { errors } = form.formState;
	return (
		<>
			<div className="space-y-1">
				<Label htmlFor="performedAt">Data e hora *</Label>
				<Input
					id="performedAt"
					type="datetime-local"
					{...form.register("performedAt")}
				/>
				{errors.performedAt && (
					<p className="text-xs text-destructive">
						{errors.performedAt.message}
					</p>
				)}
			</div>
			<div className="space-y-1">
				<Label htmlFor="reason">Motivo</Label>
				<Input id="reason" {...form.register("reason")} />
			</div>
		</>
	);
}
