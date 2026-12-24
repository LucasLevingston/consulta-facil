import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FileUploader } from "./FileUploader";

vi.mock("react-dropzone", () => ({
	useDropzone: vi.fn((options) => ({
		getRootProps: () => ({
			onDrop: (e: unknown) => {
				const event = e as unknown as { dataTransfer: { files: File[] } };
				options.onDrop?.(event?.dataTransfer?.files || []);
			},
		}),
		getInputProps: () => ({
			type: "file",
		}),
	})),
}));

vi.mock("next/image", () => ({
	default: ({ src, alt, ...props }: unknown) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img src={src} alt={alt} {...props} />
	),
}));

vi.mock("@/lib/utils/convert-file-to-url", () => ({
	convertFileToUrl: (file: File) => `data:${file.type};base64,mock`,
}));

describe("FileUploader", () => {
	it("renders upload icon when no files are selected", () => {
		render(
			<FileUploader
				files={undefined}
				onChange={vi.fn()}
				currentFile="/assets/icons/upload.svg"
			/>,
		);

		const uploadIcon = screen.getByAltText("upload");
		expect(uploadIcon).toBeInTheDocument();
		expect(uploadIcon).toHaveAttribute("src", "/assets/icons/upload.svg");
	});

	it("renders upload instructions", () => {
		render(<FileUploader files={undefined} onChange={vi.fn()} />);

		expect(screen.getByText(/Clique pra fazer o upload/i)).toBeInTheDocument();
		expect(screen.getByText(/ou arraste o arquivo/i)).toBeInTheDocument();
	});

	it("renders file format requirements", () => {
		render(<FileUploader files={undefined} onChange={vi.fn()} />);

		expect(screen.getByText(/SVG, PNG, JPG ou GIF/i)).toBeInTheDocument();
		expect(screen.getByText(/máx\. 800x400px/i)).toBeInTheDocument();
	});

	it("displays uploaded image for single file when not profile image", () => {
		const file = new File([""], "test.png", { type: "image/png" });

		render(
			<FileUploader files={[file]} onChange={vi.fn()} imageProfile={false} />,
		);

		const uploadedImage = screen.getByAltText("uploaded image");
		expect(uploadedImage).toBeInTheDocument();
		expect(uploadedImage).toHaveClass("max-h-[400px]");
	});

	it("displays uploaded image as circular when profile image", () => {
		const file = new File([""], "profile.png", { type: "image/png" });

		render(
			<FileUploader files={[file]} onChange={vi.fn()} imageProfile={true} />,
		);

		const profileImage = screen.getByAltText("uploaded image");
		expect(profileImage).toBeInTheDocument();
		expect(profileImage).toHaveClass("rounded-full");
		expect(profileImage).toHaveClass("max-h-[100px]");
	});

	it("hides upload instructions when file is selected", () => {
		const file = new File([""], "test.png", { type: "image/png" });

		render(
			<FileUploader files={[file]} onChange={vi.fn()} imageProfile={false} />,
		);

		expect(
			screen.queryByText(/Clique pra fazer o upload/i),
		).not.toBeInTheDocument();
	});

	it("renders input element from dropzone", () => {
		render(<FileUploader files={undefined} onChange={vi.fn()} />);

		const input = document.querySelector("input[type='file']");
		expect(input).toBeInTheDocument();
	});

	it("renders correctly with empty file array", () => {
		render(<FileUploader files={[]} onChange={vi.fn()} />);

		expect(screen.getByText(/Clique pra fazer o upload/i)).toBeInTheDocument();
	});

	it("applies dashed border when files exist and not profile image", () => {
		const file = new File([""], "test.png", { type: "image/png" });
		const { container } = render(
			<FileUploader files={[file]} onChange={vi.fn()} imageProfile={false} />,
		);

		const uploadArea = container.firstChild as HTMLElement;
		expect(uploadArea).toHaveClass("border", "border-dashed");
	});

	it("does not apply border when image is profile picture", () => {
		const file = new File([""], "profile.png", { type: "image/png" });
		const { container } = render(
			<FileUploader files={[file]} onChange={vi.fn()} imageProfile={true} />,
		);

		const uploadArea = container.firstChild as HTMLElement;
		expect(uploadArea).not.toHaveClass("border-dashed");
	});

	it("renders with cursor pointer class", () => {
		const { container } = render(
			<FileUploader files={undefined} onChange={vi.fn()} />,
		);

		const uploadArea = container.firstChild as HTMLElement;
		expect(uploadArea).toHaveClass("cursor-pointer");
	});

	it("applies dark mode styles", () => {
		const { container } = render(
			<FileUploader files={undefined} onChange={vi.fn()} />,
		);

		const uploadArea = container.firstChild as HTMLElement;
		expect(uploadArea).toHaveClass("dark:bg-dark-400");
	});

	it("displays only first file when multiple files provided", () => {
		const file1 = new File([""], "test1.png", { type: "image/png" });
		const file2 = new File([""], "test2.png", { type: "image/png" });

		render(
			<FileUploader
				files={[file1, file2]}
				onChange={vi.fn()}
				imageProfile={false}
			/>,
		);

		const images = screen.getAllByAltText("uploaded image");
		expect(images).toHaveLength(1);
	});
});
