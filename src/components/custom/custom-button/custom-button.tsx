"use client";

import { cn } from "@/lib/utils/cn";
import { Button } from "../../ui/button";
import type { CustomButtonProps } from "./custom-button.types";

const baseStyles =
	"inline-flex h-10 cursor-pointer items-center justify-center rounded-md px-5 text-sm font-medium tracking-tight transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:h-11 sm:px-6";

const variants = {
	default: cn("bg-primary text-primary-foreground hover:bg-primary/90"),

	outline: cn(
		"border border-border bg-background text-foreground",
		"hover:bg-muted hover:text-foreground",
	),

	destructive: cn(
		"bg-destructive text-destructive-foreground hover:bg-destructive/90",
	),

	secondary: cn("bg-secondary text-secondary-foreground hover:bg-secondary/80"),

	ghost: cn("text-foreground hover:bg-accent hover:text-accent-foreground"),
};

export const CustomButton = ({
	className,
	children,
	variant = "default",
	...props
}: CustomButtonProps) => {
	return (
		<Button
			{...props}
			// Without this, a ghost button keeps the default blue background of Button.
			variant={variant === "ghost" ? "ghost" : "default"}
			className={cn(baseStyles, variants[variant], className)}
		>
			{children}
		</Button>
	);
};
