"use client";

import {
	coreFeatures,
	createCoreRowModel,
	createPaginatedRowModel,
	flexRender,
	type RowData,
	stockFeatures,
	tableFeatures,
	useTable,
} from "@tanstack/react-table";

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import type { DataTableProps } from "./DataTable.types";

const _features = tableFeatures({
	...coreFeatures,
	...stockFeatures,
	coreRowModel: createCoreRowModel(),
	paginatedRowModel: createPaginatedRowModel(),
});

export function DataTable<TData extends RowData>({
	columns,
	data,
}: DataTableProps<TData>) {
	const table = useTable<typeof _features, TData>({
		features: _features,
		data,
		// biome-ignore lint/suspicious/noExplicitAny: v9 ColumnDef<TFeatures,TData> — caller uses ColumnDef<any,TData>
		columns: columns as any,
	});

	return (
		<div className="overflow-x-auto">
			<Table>
				<TableHeader>
					{table.getHeaderGroups().map((headerGroup) => (
						<TableRow key={headerGroup.id}>
							{headerGroup.headers.map((header) => (
								<TableHead key={header.id}>
									{header.isPlaceholder
										? null
										: flexRender(
												header.column.columnDef.header,
												header.getContext(),
											)}
								</TableHead>
							))}
						</TableRow>
					))}
				</TableHeader>
				<TableBody>
					{table.getRowModel().rows.length ? (
						table.getRowModel().rows.map((row) => (
							<TableRow
								key={row.id}
								data-state={row.getIsSelected() && "selected"}
							>
								{row.getVisibleCells().map((cell) => (
									<TableCell key={cell.id}>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</TableCell>
								))}
							</TableRow>
						))
					) : (
						<TableRow>
							<TableCell
								colSpan={columns.length}
								className="h-24 text-center text-sm text-muted-foreground"
							>
								Sem resultados.
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	);
}
