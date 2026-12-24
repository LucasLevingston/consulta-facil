import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
	default: ({
		src,
		alt,
		className,
		...props
	}: {
		src: string;
		alt: string;
		className: string;
	} & Record<string, unknown>) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img
			{...props}
			src={src}
			alt={alt}
			className={className}
			data-testid="next-image"
		/>
	),
}));

vi.mock("react-dropzone", () => ({
	useDropzone: ({ onDrop }: { onDrop: (files: File[]) => void }) => ({
		getRootProps: () => ({
			onDrop: (e: { dataTransfer: { files: FileList } }) => {
				const files = Array.from(e.dataTransfer.files);
				onDrop(files);
			},
		}),
		getInputProps: () => ({
			type: "file",
		}),
	}),
}));

vi.mock("@/lib/utils/convert-file-to-url", () => ({
	convertFileToUrl: (file: File) => `blob:url/${file.name}`,
}));

import { FileUploader } from "./FileUploader";

describe("FileUploader", () => {
	const mockOnChange = vi.fn();

	it("renders upload icon when no files selected", () => {
		render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);
		expect(screen.getByAltText("upload")).toBeInTheDocument();
	});

	it("renders upload instructions when no files selected", () => {
		render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);
		expect(screen.getByText(/Clique pra fazer o upload/)).toBeInTheDocument();
		expect(screen.getByText(/ou arraste o arquivo/)).toBeInTheDocument();
	});

	it("renders file format requirements", () => {
		render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);
		expect(screen.getByText(/SVG, PNG, JPG ou GIF/)).toBeInTheDocument();
	});

	it("renders image when file is selected (imageProfile=false)", () => {
		const file = new File(["content"], "test.png", { type: "image/png" });
		render(
			<FileUploader
				files={[file]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);
		const image = screen.getByTestId("next-image");
		expect(image).toBeInTheDocument();
	});

	it("renders profile image when file is selected (imageProfile=true)", () => {
		const file = new File(["content"], "profile.png", { type: "image/png" });
		render(
			<FileUploader
				files={[file]}
				onChange={mockOnChange}
				imageProfile={true}
				currentFile="/assets/icons/upload.svg"
			/>,
		);
		const image = screen.getByTestId("next-image");
		expect(image).toHaveAttribute("alt", "uploaded image");
	});
});
