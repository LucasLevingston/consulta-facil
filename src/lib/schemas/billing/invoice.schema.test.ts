import { describe, expect, it } from "vitest";
import type { InvoiceResponse } from "./invoice.schema";

describe("InvoiceResponse type", () => {
	it("should have all required properties", () => {
		const invoice: InvoiceResponse = {
			id: "inv-123",
			paymentId: "pay-456",
			invoiceNumber: "INV-001",
			pdfUrl: "https://example.com/invoice.pdf",
			hostedUrl: "https://example.com/hosted",
			createdAt: "2024-01-15T10:30:00Z",
		};

		expect(invoice.id).toBe("inv-123");
		expect(invoice.paymentId).toBe("pay-456");
		expect(invoice.invoiceNumber).toBe("INV-001");
		expect(invoice.pdfUrl).toBe("https://example.com/invoice.pdf");
		expect(invoice.hostedUrl).toBe("https://example.com/hosted");
		expect(invoice.createdAt).toBe("2024-01-15T10:30:00Z");
	});

	it("should allow null pdfUrl", () => {
		const invoice: InvoiceResponse = {
			id: "inv-123",
			paymentId: "pay-456",
			invoiceNumber: "INV-001",
			pdfUrl: null,
			hostedUrl: "https://example.com/hosted",
			createdAt: "2024-01-15T10:30:00Z",
		};

		expect(invoice.pdfUrl).toBeNull();
	});

	it("should allow null hostedUrl", () => {
		const invoice: InvoiceResponse = {
			id: "inv-123",
			paymentId: "pay-456",
			invoiceNumber: "INV-001",
			pdfUrl: "https://example.com/invoice.pdf",
			hostedUrl: null,
			createdAt: "2024-01-15T10:30:00Z",
		};

		expect(invoice.hostedUrl).toBeNull();
	});

	it("should allow both urls to be null", () => {
		const invoice: InvoiceResponse = {
			id: "inv-123",
			paymentId: "pay-456",
			invoiceNumber: "INV-001",
			pdfUrl: null,
			hostedUrl: null,
			createdAt: "2024-01-15T10:30:00Z",
		};

		expect(invoice.pdfUrl).toBeNull();
		expect(invoice.hostedUrl).toBeNull();
	});

	it("should handle different ISO date formats", () => {
		const invoice: InvoiceResponse = {
			id: "inv-123",
			paymentId: "pay-456",
			invoiceNumber: "INV-001",
			pdfUrl: null,
			hostedUrl: null,
			createdAt: "2024-12-24T23:59:59.999Z",
		};

		expect(invoice.createdAt).toBe("2024-12-24T23:59:59.999Z");
	});
});
