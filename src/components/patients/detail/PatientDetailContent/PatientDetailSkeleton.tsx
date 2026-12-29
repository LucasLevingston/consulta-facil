import { Skeleton } from "@/components/ui/skeleton";

export function PatientDetailSkeleton() {
	return (
		<div className="max-w-3xl mx-auto space-y-6">
			<Skeleton className="h-10 w-32" />
			<Skeleton className="h-48 w-full rounded-3xl" />
			<Skeleton className="h-40 w-full rounded-2xl" />
			<Skeleton className="h-64 w-full rounded-2xl" />
		</div>
	);
}
