"use client";

import { Bell, CheckCheck } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { NotificationItem } from "./NotificationItem";
import { useHasReadableUnread } from "./use-has-readable-unread";
import { useMarkAllAsRead } from "./use-mark-all-as-read";
import { useNotifications } from "./use-notifications";
import { useUnreadCount } from "./use-unread-count";

export function NotificationBell() {
	const [open, setOpen] = useState(false);
	const { data: unreadCount = 0 } = useUnreadCount();
	const { data: notifications = [], isError: notificationsError } =
		useNotifications();
	const markAll = useMarkAllAsRead();
	const hasReadableUnread = useHasReadableUnread();
	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button
					size="icon"
					aria-label="Notificações"
					className="relative h-10 w-10 rounded-2xl border border-border bg-background/60 text-foreground backdrop-blur hover:bg-primary/10 hover:text-primary"
				>
					<Bell className="h-4 w-4" />
					{unreadCount > 0 && (
						<Badge className="absolute -right-1 -top-1 flex h-4 w-4 animate-pulse items-center justify-center rounded-full bg-primary p-0 text-[10px] font-bold text-primary-foreground">
							{unreadCount > 9 ? "9+" : unreadCount}
						</Badge>
					)}
				</Button>
			</PopoverTrigger>
			<PopoverContent align="end" className="w-80 p-0 shadow-lg" sideOffset={8}>
				<div className="flex items-center justify-between bg-muted/30 px-4 py-3">
					<div className="flex items-center gap-2">
						<Bell className="h-4 w-4 text-primary" />
						<p className="text-sm font-semibold text-foreground">
							Notificações
						</p>
						{unreadCount > 0 && (
							<span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
								{unreadCount}
							</span>
						)}
					</div>
					{hasReadableUnread && (
						<Button
							variant="ghost"
							size="sm"
							className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground"
							onClick={() => markAll.mutate()}
						>
							<CheckCheck className="h-3 w-3" />
							Marcar todas como lidas
						</Button>
					)}
				</div>
				<Separator />
				{notificationsError ? (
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
							<p className="text-sm font-medium text-foreground">
								Tudo em dia!
							</p>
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
				)}
			</PopoverContent>
		</Popover>
	);
}
