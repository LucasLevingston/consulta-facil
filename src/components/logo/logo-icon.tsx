import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import type { LogoIconProps } from "./logo-icon.types";

export const LogoIcon = ({ className, ...props }: LogoIconProps) => {
	return (
		<>
			<Image
				src="/assets/icons/logo-icon.svg"
				alt="Saúde Fácil"
				width={40}
				height={40}
				{...props}
				className={cn("dark:hidden", className)}
			/>
			<Image
				src="/assets/icons/logo-icon-dark.svg"
				alt="Saúde Fácil"
				width={40}
				height={40}
				{...props}
				className={cn("hidden dark:block", className)}
			/>
		</>
	);
};
