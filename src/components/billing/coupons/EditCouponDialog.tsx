"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { type UpdateCouponData, updateCouponSchema } from "@/features/billing";
import { buildCouponUpdatePayload } from "./build-coupon-update-payload";
import type { EditCouponDialogProps } from "./EditCouponDialog.types";
import { EditCouponForm } from "./EditCouponForm";
import { useAdminUpdateCoupon } from "./use-admin-update-coupon";

export function EditCouponDialog({ coupon }: EditCouponDialogProps) {
	const [open, setOpen] = useState(false);
	const update = useAdminUpdateCoupon();

	const defaults: UpdateCouponData = {
		description: coupon.description ?? "",
		status: coupon.status,
		maxUses: coupon.maxUses ?? undefined,
		expiresAt: coupon.expiresAt ? coupon.expiresAt.split("T")[0] : "",
	};
	const form = useForm<UpdateCouponData>({
		resolver: zodResolver(updateCouponSchema),
		defaultValues: defaults,
	});

	// This component stays mounted across closes, so each open starts from the saved coupon.
	function handleOpenChange(next: boolean) {
		if (next) form.reset(defaults);
		setOpen(next);
	}

	function onSubmit(data: UpdateCouponData) {
		const payload = buildCouponUpdatePayload(data, coupon);
		update.mutate(
			{ id: coupon.id, data: payload },
			{ onSuccess: () => setOpen(false) },
		);
	}

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogTrigger asChild>
				<Button variant="ghost" size="sm">
					Editar
				</Button>
			</DialogTrigger>
			<DialogContent className="max-w-md">
				<DialogHeader>
					<DialogTitle>Editar Cupom — {coupon.code}</DialogTitle>
				</DialogHeader>
				<Form {...form}>
					<EditCouponForm
						control={form.control}
						onSubmit={form.handleSubmit(onSubmit)}
						isPending={update.isPending}
					/>
				</Form>
			</DialogContent>
		</Dialog>
	);
}
