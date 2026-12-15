import { BellRing } from "lucide-react";
import type { PageHeaderProps } from "./page-header.types";

const PageHeader = ({
	title,
	description,
	count,
	countLabel = "canal",
	countLabelPlural,
	icon,
}: PageHeaderProps) => {
	return (
		<div className="flex flex-col gap-5 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
			<div className="flex items-start gap-3 sm:items-center">
				<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
					{icon || <BellRing className="h-4 w-4" />}
				</div>
				<div className="min-w-0">
					<h1 className="break-words text-xl font-bold tracking-tight text-foreground sm:text-2xl">
						{title}
					</h1>
					<p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
				</div>
			</div>
			{typeof count === "number" && (
				<span className="inline-flex w-fit items-center rounded-full border border-primary/20 bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
					{count}{" "}
					{count !== 1 ? (countLabelPlural ?? `${countLabel}s`) : countLabel}
				</span>
			)}
		</div>
	);
};

export default PageHeader;
