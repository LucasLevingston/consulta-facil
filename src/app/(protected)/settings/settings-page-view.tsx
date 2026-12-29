"use client";

import { Settings } from "lucide-react";
import { usePermission } from "@/components/auth/hooks";
import { AvatarUpload } from "@/components/custom/avatar-upload";
import PageHeader from "@/components/custom/page-header";
import { useApplicationStatus } from "@/components/professionals/hooks";
import { DataPrivacyCard } from "@/components/profile/data-privacy";
import { NotificationPreferencesCard } from "@/components/profile/notification-preferences";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useUserStore } from "@/features/auth";
import { PatientSettingsFields } from "./patient-settings-fields";
import { ProfessionalSettingsFields } from "./professional-settings-fields";

export function SettingsPageView() {
	const { user } = useUserStore();
	const { can } = usePermission();
	const isProfessional = can("professional:manage");
	const { data: myProfile } = useApplicationStatus(isProfessional);

	return (
		<div className="space-y-6">
			<PageHeader
				title="Configurações"
				description="Gerencie suas informações pessoais e preferências."
				icon={<Settings className="h-6 w-6" />}
			/>
			<Card className="shadow-sm">
				<CardHeader className="border-b border-border/60 pb-4">
					<div className="flex items-center gap-3">
						<div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
							<Settings className="h-4 w-4" />
						</div>
						<div>
							<CardTitle className="text-base">Foto de perfil</CardTitle>
							<CardDescription className="text-xs">
								Clique na câmera para alterar sua foto.
							</CardDescription>
						</div>
					</div>
				</CardHeader>
				<CardContent className="pt-5">
					<AvatarUpload size="lg" />
				</CardContent>
			</Card>
			<NotificationPreferencesCard />
			{isProfessional ? (
				<ProfessionalSettingsFields
					userId={user?.id ?? ""}
					userEmail={user?.email ?? ""}
					profile={myProfile ?? undefined}
				/>
			) : (
				// Receptionists and admins have no patient health record: the API answers 403.
				user?.role === "PATIENT" && (
					<PatientSettingsFields
						userId={user?.id ?? ""}
						userEmail={user?.email ?? ""}
					/>
				)
			)}
			<DataPrivacyCard />
		</div>
	);
}
