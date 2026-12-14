import { UploadJSXConverter, type JSXConverterArgs, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { SerializedUploadNode } from "@payloadcms/richtext-lexical";
import { IMAGE_SIZES } from "@/lib/constants";
import { parseAspectRatio } from "@/lib/utils";
import type { Media } from "@/payload-types";
import CodeBlock from "./blocks/CodeBlock";
import Gallery from "./blocks/Gallery";

type CodeBlockNode = {
	type: "block";
	fields: {
		blockType: "Code";
		code: string;
		language?: string | null;
	};
};

type GalleryBlockNode = {
	type: "block";
	fields: {
		blockType: "Gallery";
		images?: (number | Media)[] | null;
		size?: string | null;
		aspectRatio?: string | null;
		customAspectRatio?: string | null;
	};
};

export const richTextConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
	...defaultConverters,
	// wrap uploads so they can be resized with the "Size" option from the editor
	upload: (args: JSXConverterArgs<SerializedUploadNode>) => {
		const size = args.node.fields?.size as keyof typeof IMAGE_SIZES | undefined;
		const className = (size && IMAGE_SIZES[size]?.className) || "";
		const render = UploadJSXConverter.upload; // Payload's default <img> / <picture> output

		return <div className={`upload ${className}`}>{typeof render === "function" ? render(args) : render}</div>;
	},
	blocks: {
		Code: ({ node }: JSXConverterArgs<CodeBlockNode>) => <CodeBlock code={node.fields.code} language={node.fields.language} />,
		Gallery: ({ node }: JSXConverterArgs<GalleryBlockNode>) => {
			// skip images that weren't loaded (e.g. deleted from the media library)
			const images = (node.fields.images ?? []).filter((image): image is Media => typeof image === "object" && !!image?.url);
			if (images.length === 0) return null;

			const { size, aspectRatio, customAspectRatio } = node.fields;
			const className = IMAGE_SIZES[size as keyof typeof IMAGE_SIZES]?.className || "";

			// use custom or auto based on first img!
			const ratio = parseAspectRatio(aspectRatio === "custom" ? customAspectRatio : aspectRatio);
			const [first] = images;
			const fitFirst = first.width && first.height ? `${first.width} / ${first.height}` : "16 / 9";

			return <Gallery images={images} className={className} aspectRatio={ratio ?? fitFirst} />;
		},
	},
});
