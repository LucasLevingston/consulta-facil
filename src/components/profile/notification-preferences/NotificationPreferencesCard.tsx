"use client";

import { Mail, MessageCircle } from "lucide-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useUserStore } from "@/features/auth";
import { useUpdateNotificationPreferences } from "./use-update-notification-preferences";

export function NotificationPreferencesCard() {
	const { user } = useUserStore();
	const { mutate, isPending } = useUpdateNotificationPreferences();
	// Opt-out model: users who never touched the setting receive messages.
	const whatsappEnabled = user?.whatsappNotificationsEnabled ?? true;
	const emailEnabled = user?.emailNotificationsEnabled ?? true;

	return (
		<Card className="shadow-sm">
			<CardHeader className="border-b border-border/60 pb-4">
				<div className="flex items-center gap-3">
					<div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
						<Mail className="h-4 w-4" />
					</div>
					<div>
						<CardTitle className="text-base">Notificações</CardTitle>
						<CardDescription className="text-xs">
							Escolha como quer receber avisos sobre suas consultas.
						</CardDescription>
					</div>
				</div>
			</CardHeader>
			<CardContent className="flex flex-col gap-0 p-0">
				<div className="flex items-center justify-between gap-4 px-6 py-4">
					<div className="flex items-start gap-3">
						<div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-green-600">
							<MessageCircle className="h-4 w-4" />
						</div>
						<div>
							<Label htmlFor="whatsapp-notifications" className="font-medium">
								Mensagens pelo WhatsApp
							</Label>
							<p className="mt-0.5 text-xs text-muted-foreground">
								Confirmações, cancelamentos e lembretes de consulta.
							</p>
						</div>
					</div>
					<Switch
						id="whatsapp-notifications"
						checked={whatsappEnabled}
						disabled={isPending || !user}
						onCheckedChange={(checked) =>
							mutate({ whatsappNotificationsEnabled: checked })
						}
					/>
				</div>
				<Separator />
				<div className="flex items-center justify-between gap-4 px-6 py-4">
					<div className="flex items-start gap-3">
						<div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
							<Mail className="h-4 w-4" />
						</div>
						<div>
							<Label htmlFor="email-notifications" className="font-medium">
								Mensagens por e-mail
							</Label>
							<p className="mt-0.5 text-xs text-muted-foreground">
								Confirmações, cancelamentos e lembretes de consulta.
							</p>
						</div>
					</div>
					<Switch
						id="email-notifications"
						checked={emailEnabled}
						disabled={isPending || !user}
						onCheckedChange={(checked) =>
							mutate({
								// The API requires the WhatsApp flag on every update.
								whatsappNotificationsEnabled:
									user?.whatsappNotificationsEnabled ?? true,
								emailNotificationsEnabled: checked,
							})
						}
					/>
				</div>
			</CardContent>
		</Card>
	);
}
