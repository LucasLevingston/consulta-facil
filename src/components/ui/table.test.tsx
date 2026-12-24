import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableFooter,
	TableHead,
	TableHeader,
	TableRow,
} from "./table";

describe("Table Components", () => {
	it("renders Table with data-slot attribute", () => {
		const { container } = render(
			<Table>
				<div>Test</div>
			</Table>,
		);
		const tableContainer = container.querySelector(
			'[data-slot="table-container"]',
		);
		expect(tableContainer).toBeInTheDocument();
	});

	it("renders TableHeader with correct data-slot", () => {
		const { container } = render(
			<table>
				<TableHeader>
					<tr>
						<th>Header</th>
					</tr>
				</TableHeader>
			</table>,
		);
		const header = container.querySelector('[data-slot="table-header"]');
		expect(header).toBeInTheDocument();
		expect(header?.tagName).toBe("THEAD");
	});

	it("renders TableBody with correct data-slot", () => {
		const { container } = render(
			<table>
				<TableBody>
					<tr>
						<td>Body</td>
					</tr>
				</TableBody>
			</table>,
		);
		const body = container.querySelector('[data-slot="table-body"]');
		expect(body).toBeInTheDocument();
		expect(body?.tagName).toBe("TBODY");
	});

	it("renders TableFooter with correct data-slot", () => {
		const { container } = render(
			<table>
				<TableFooter>
					<tr>
						<td>Footer</td>
					</tr>
				</TableFooter>
			</table>,
		);
		const footer = container.querySelector('[data-slot="table-footer"]');
		expect(footer).toBeInTheDocument();
		expect(footer?.tagName).toBe("TFOOT");
	});

	it("renders TableRow with correct data-slot", () => {
		const { container } = render(
			<table>
				<tbody>
					<TableRow>
						<td>Row</td>
					</TableRow>
				</tbody>
			</table>,
		);
		const row = container.querySelector('[data-slot="table-row"]');
		expect(row).toBeInTheDocument();
		expect(row?.tagName).toBe("TR");
	});

	it("renders TableHead with correct data-slot", () => {
		const { container } = render(
			<table>
				<thead>
					<tr>
						<TableHead>Header Cell</TableHead>
					</tr>
				</thead>
			</table>,
		);
		const head = container.querySelector('[data-slot="table-head"]');
		expect(head).toBeInTheDocument();
		expect(head?.tagName).toBe("TH");
	});

	it("renders TableCell with correct data-slot", () => {
		const { container } = render(
			<table>
				<tbody>
					<tr>
						<TableCell>Cell Content</TableCell>
					</tr>
				</tbody>
			</table>,
		);
		const cell = container.querySelector('[data-slot="table-cell"]');
		expect(cell).toBeInTheDocument();
		expect(cell?.tagName).toBe("TD");
		expect(cell?.textContent).toBe("Cell Content");
	});

	it("renders TableCaption with correct data-slot", () => {
		const { container } = render(
			<table>
				<TableCaption>Table Caption</TableCaption>
			</table>,
		);
		const caption = container.querySelector('[data-slot="table-caption"]');
		expect(caption).toBeInTheDocument();
		expect(caption?.tagName).toBe("CAPTION");
		expect(caption?.textContent).toBe("Table Caption");
	});

	it("renders complete table structure", () => {
		const { container } = render(
			<Table>
				<table>
					<TableHeader>
						<TableRow>
							<TableHead>Name</TableHead>
							<TableHead>Email</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						<TableRow>
							<TableCell>John</TableCell>
							<TableCell>john@example.com</TableCell>
						</TableRow>
						<TableRow>
							<TableCell>Jane</TableCell>
							<TableCell>jane@example.com</TableCell>
						</TableRow>
					</TableBody>
				</table>
			</Table>,
		);
		expect(screen.getByText("Name")).toBeInTheDocument();
		expect(screen.getByText("Email")).toBeInTheDocument();
		expect(screen.getByText("John")).toBeInTheDocument();
		expect(screen.getByText("jane@example.com")).toBeInTheDocument();
	});

	it("applies custom className to Table", () => {
		const { container } = render(
			<Table className="my-custom-class">
				<div>Test</div>
			</Table>,
		);
		const table = container.querySelector("table");
		expect(table).toHaveClass("my-custom-class");
	});
});
