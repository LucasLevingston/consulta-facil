import type { Metadata } from "next";
import type { PropsWithChildren } from "react";
import { AdminGuard } from "./admin-guard";

export const metadata: Metadata = {
	title: "Painel Admin — Saúde Fácil",
	description: "Painel administrativo",
};

export default function AdminLayout({ children }: PropsWithChildren) {
	return <AdminGuard>{children}</AdminGuard>;
}
