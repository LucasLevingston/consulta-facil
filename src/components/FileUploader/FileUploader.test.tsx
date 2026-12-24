import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("react-dropzone");
vi.mock("next/image", () => ({
	default: ({
		src,
		alt,
		width,
		height,
		className,
	}: Record<string, unknown>) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img
			src={String(src)}
			alt={String(alt)}
			width={Number(width)}
			height={Number(height)}
			className={String(className)}
		/>
	),
}));

vi.mock("@/lib/utils/convert-file-to-url", () => ({
	convertFileToUrl: (file: File) => URL.createObjectURL(file),
}));

import { useDropzone } from "react-dropzone";
import { FileUploader } from "./FileUploader";

const mockUseDropzone = vi.mocked(useDropzone);

describe("FileUploader", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseDropzone.mockReturnValue({
			getRootProps: () => ({
				onDrop: vi.fn(),
			}),
			getInputProps: () => ({
				type: "file",
			}),
			isDragActive: false,
			isDragAccept: false,
			isDragReject: false,
		} as never);
	});

	it("renders upload prompt when no files", () => {
		render(
			<FileUploader
				files={undefined}
				onChange={vi.fn()}
				currentFile="/assets/icons/upload.svg"
			/>,
		);
		expect(screen.getByText(/Clique pra fazer o upload/)).toBeInTheDocument();
		expect(screen.getByText(/ou arraste o arquivo/)).toBeInTheDocument();
	});

	it("renders file format hint", () => {
		render(
			<FileUploader
				files={undefined}
				onChange={vi.fn()}
				currentFile="/assets/icons/upload.svg"
			/>,
		);
		expect(screen.getByText(/SVG, PNG, JPG ou GIF/)).toBeInTheDocument();
	});

	it("displays default upload icon when no current file", () => {
		render(
			<FileUploader
				files={undefined}
				onChange={vi.fn()}
				currentFile={undefined}
			/>,
		);
		const img = screen.getByAltText("upload");
		expect(img).toHaveAttribute("src", "/assets/icons/upload.svg");
	});

	it("displays custom current file icon when provided", () => {
		render(
			<FileUploader
				files={undefined}
				onChange={vi.fn()}
				currentFile="/custom/icon.svg"
			/>,
		);
		const img = screen.getByAltText("upload");
		expect(img).toHaveAttribute("src", "/custom/icon.svg");
	});

	it("renders profile image with correct dimensions when imageProfile is true", () => {
		const file = new File(["test"], "test.jpg", { type: "image/jpeg" });
		render(<FileUploader files={[file]} onChange={vi.fn()} imageProfile />);
		const img = screen.getByAltText("uploaded image");
		expect(img).toHaveAttribute("width", "100");
		expect(img).toHaveAttribute("height", "100");
		expect(img).toHaveClass("rounded-full");
	});

	it("renders large image when imageProfile is false", () => {
		const file = new File(["test"], "test.jpg", { type: "image/jpeg" });
		render(
			<FileUploader files={[file]} onChange={vi.fn()} imageProfile={false} />,
		);
		const img = screen.getByAltText("uploaded image");
		expect(img).toHaveAttribute("width", "1000");
		expect(img).toHaveAttribute("height", "1000");
		expect(img).toHaveClass("max-h-[400px]");
	});

	it("calls onChange when files are dropped", async () => {
		const onChange = vi.fn();
		const mockGetRootProps = vi.fn(() => ({
			onDrop: (files: File[]) => onChange(files),
		}));
		mockUseDropzone.mockReturnValue({
			getRootProps: mockGetRootProps,
			getInputProps: () => ({ type: "file" }),
			isDragActive: false,
			isDragAccept: false,
			isDragReject: false,
		} as never);

		render(
			<FileUploader
				files={undefined}
				onChange={onChange}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const rootProps = mockGetRootProps();
		const testFile = new File(["content"], "test.jpg", { type: "image/jpeg" });
		rootProps.onDrop([testFile]);

		await waitFor(() => {
			expect(onChange).toHaveBeenCalledWith([testFile]);
		});
	});

	it("renders empty file array correctly", () => {
		render(
			<FileUploader
				files={[]}
				onChange={vi.fn()}
				currentFile="/assets/icons/upload.svg"
			/>,
		);
		expect(screen.getByText(/Clique pra fazer o upload/)).toBeInTheDocument();
	});
});
