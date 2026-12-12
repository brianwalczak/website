import { UploadJSXConverter, type JSXConverterArgs, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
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
	// wrap uploads so they can be spaced out from the surrounding content
	upload: (args) => {
		const render = UploadJSXConverter.upload; // Payload's default <img> / <picture> output

		return <div className="upload">{typeof render === "function" ? render(args) : render}</div>;
	},
	blocks: {
		Code: ({ node }: JSXConverterArgs<CodeBlockNode>) => <CodeBlock code={node.fields.code} language={node.fields.language} />,
	},
});
