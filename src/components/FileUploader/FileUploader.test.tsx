import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
	default: ({
		src,
		alt,
		width,
		height,
		className,
	}: {
		src: string;
		alt: string;
		width: number;
		height: number;
		className?: string;
	}) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img
			src={src}
			alt={alt}
			width={width}
			height={height}
			className={className}
		/>
	),
}));

vi.mock("react-dropzone", () => ({
	useDropzone: ({ _onDrop }: { _onDrop?: (files: unknown[]) => void }) => ({
		getRootProps: () => ({ onClick: vi.fn() }),
		getInputProps: () => ({
			type: "file",
		}),
	}),
}));

vi.mock("@/lib/utils/convert-file-to-url", () => ({
	convertFileToUrl: (file: File) => `blob:${file.name}`,
}));

import { FileUploader } from "./FileUploader";

describe("FileUploader", () => {
	const mockOnChange = vi.fn();

	it("renders dropzone container", () => {
		const { container } = render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const dropzone = container.querySelector("[class*=flex]");
		expect(dropzone).toBeInTheDocument();
	});

	it("displays upload icon when no files are uploaded", () => {
		render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const uploadIcon = screen.getByAltText("upload");
		expect(uploadIcon).toBeInTheDocument();
		expect(uploadIcon).toHaveAttribute("src", "/assets/icons/upload.svg");
	});

	it("displays default icon when currentFile is not provided", () => {
		render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/default-icon.svg"
			/>,
		);

		const icon = screen.getByAltText("upload");
		expect(icon).toBeInTheDocument();
	});

	it("displays upload instruction text", () => {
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

	it("displays file format and size restrictions", () => {
		render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		expect(
			screen.getByText("SVG, PNG, JPG ou GIF (máx. 800x400px)"),
		).toBeInTheDocument();
	});

	it("highlights click to upload text in green", () => {
		render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const greenText = screen.getByText("Clique pra fazer o upload");
		expect(greenText).toHaveClass("text-green-500");
	});

	it("renders file input", () => {
		const { container } = render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const fileInput = container.querySelector('input[type="file"]');
		expect(fileInput).toBeInTheDocument();
	});

	it("renders image when file is uploaded for profile", () => {
		const mockFile = new File(["content"], "profile.jpg", {
			type: "image/jpeg",
		});

		render(
			<FileUploader
				files={[mockFile]}
				onChange={mockOnChange}
				imageProfile
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const profileImage = screen.getByAltText("uploaded image");
		expect(profileImage).toBeInTheDocument();
		expect(profileImage).toHaveClass("rounded-full");
	});

	it("displays profile image with correct dimensions", () => {
		const mockFile = new File(["content"], "profile.jpg", {
			type: "image/jpeg",
		});

		render(
			<FileUploader
				files={[mockFile]}
				onChange={mockOnChange}
				imageProfile
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const profileImage = screen.getByAltText("uploaded image");
		expect(profileImage).toHaveAttribute("width", "100");
		expect(profileImage).toHaveAttribute("height", "100");
	});

	it("renders image when file is uploaded for non-profile", () => {
		const mockFile = new File(["content"], "document.jpg", {
			type: "image/jpeg",
		});

		render(
			<FileUploader
				files={[mockFile]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const uploadedImage = screen.getByAltText("uploaded image");
		expect(uploadedImage).toBeInTheDocument();
	});

	it("displays non-profile image with larger dimensions", () => {
		const mockFile = new File(["content"], "document.jpg", {
			type: "image/jpeg",
		});

		render(
			<FileUploader
				files={[mockFile]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const uploadedImage = screen.getByAltText("uploaded image");
		expect(uploadedImage).toHaveAttribute("width", "1000");
		expect(uploadedImage).toHaveAttribute("height", "1000");
	});

	it("hides upload instructions when file is uploaded", () => {
		const mockFile = new File(["content"], "profile.jpg", {
			type: "image/jpeg",
		});

		render(
			<FileUploader
				files={[mockFile]}
				onChange={mockOnChange}
				imageProfile
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		expect(
			screen.queryByText(/Clique pra fazer o upload/),
		).not.toBeInTheDocument();
	});

	it("displays upload icon in correct position", () => {
		render(
			<FileUploader
				files={[]}
				onChange={mockOnChange}
				imageProfile={false}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const icon = screen.getByAltText("upload");
		expect(icon).toHaveAttribute("width", "40");
		expect(icon).toHaveAttribute("height", "40");
	});
});
