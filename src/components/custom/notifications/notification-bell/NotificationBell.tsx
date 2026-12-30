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
import { Separator } from "@/components/ui/separator";
import { NotificationBellContent } from "./NotificationBellContent";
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
				<NotificationBellContent
					notifications={notifications}
					hasError={notificationsError}
				/>
			</PopoverContent>
		</Popover>
	);
}
