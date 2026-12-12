import { UploadJSXConverter, type JSXConverterArgs, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { SerializedUploadNode } from "@payloadcms/richtext-lexical";
import { IMAGE_SIZES } from "@/lib/constants";
import CodeBlock from "./blocks/CodeBlock";

type CodeBlockNode = {
	type: "block";
	fields: {
		blockType: "Code";
		code: string;
		language?: string | null;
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
	},
});
