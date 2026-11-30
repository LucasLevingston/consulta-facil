import type { ColumnDef, RowData } from "@tanstack/react-table";

export interface DataTableProps<TData extends RowData> {
	// biome-ignore lint/suspicious/noExplicitAny: v9 ColumnDef<TFeatures,TData> — TFeatures unknown at usage site
	columns: ColumnDef<any, TData>[];
	data: TData[];
}
