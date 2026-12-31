import "@testing-library/react";
import "@testing-library/jest-dom";
import "@/lib/zod/pt-br";

process.env.NEXT_PUBLIC_API_URL = "http://localhost:8080";

// Polyfill ResizeObserver for components that use it (e.g., radix-ui Slider)
globalThis.ResizeObserver = class ResizeObserver {
	observe() {}
	unobserve() {}
	disconnect() {}
};
