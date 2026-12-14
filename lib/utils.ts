import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { convertLexicalToPlaintext } from "@payloadcms/richtext-lexical/plaintext";

export function extractText(data: SerializedEditorState): string {
	try {
		return convertLexicalToPlaintext({ data });
	} catch {
		return "";
	}
}

export function formatDate(str: string): string {
	const date = new Date(str);

	// this should give us a format like Jan 17, 2026
	return date.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

export function calcReadTime(text: string): string {
	if (!text) return "1 min read";

	const words = (text.match(/\b\w+\b/g) || []).length; // word count
	return `${Math.max(1, Math.ceil(words / 238))} min read`;
}

export function parseAspectRatio(value?: string | null): string | null {
	const match = value?.trim().match(/^(\d*\.?\d+)\s*(?:[:/x]\s*(\d*\.?\d+))?$/i);
	if (!match) return null;

	const width = Number(match[1]);
	const height = Number(match[2] ?? 1);

	return width > 0 && height > 0 ? `${width} / ${height}` : null;
}
