"use client";

import { Bell } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { NotificationBellContentProps } from "./NotificationBellContent.types";
import { NotificationItem } from "./NotificationItem";

export function NotificationBellContent({
	notifications,
	hasError,
}: NotificationBellContentProps) {
	return hasError ? (
		<div className="flex flex-col items-center gap-2 py-12 text-center">
			<p className="text-sm font-medium text-destructive">
				Não foi possível carregar as notificações.
			</p>
		</div>
	) : notifications.length === 0 ? (
		<div className="flex flex-col items-center gap-3 py-12 text-center">
			<div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted/50 ring-1 ring-border">
				<Bell className="h-6 w-6 text-muted-foreground/50" />
			</div>
			<div>
				<p className="text-sm font-medium text-foreground">Tudo em dia!</p>
				<p className="mt-0.5 text-xs text-muted-foreground">
					Nenhuma notificação por enquanto.
				</p>
			</div>
		</div>
	) : (
		<ScrollArea className="max-h-[360px]">
			<div className="flex flex-col gap-1 p-2">
				{notifications.map((n, i) => (
					<div key={n.id}>
						<NotificationItem notification={n} />
						{i < notifications.length - 1 && (
							<Separator className="my-1 opacity-50" />
						)}
					</div>
				))}
			</div>
		</ScrollArea>
	);
}
