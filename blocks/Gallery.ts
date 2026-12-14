import type { Block } from "payload";
import { GALLERY_ASPECT_RATIOS, IMAGE_SIZES } from "@/lib/constants";
import { parseAspectRatio } from "@/lib/utils";

// a group of images that readers can click (or swipe) through on a blog post
export const GalleryBlock: Block = {
	slug: "Gallery",
	labels: {
		singular: "Image Gallery",
		plural: "Image Galleries",
	},
	fields: [
		{
			label: "Images",
			name: "images",
			type: "upload",
			relationTo: "media",
			hasMany: true,
			required: true,
			minRows: 2,
		},
		{
			type: "row",
			fields: [
				{
					label: "Size",
					name: "size",
					type: "select",
					defaultValue: "full",
					options: Object.entries(IMAGE_SIZES)
						.filter(([value]) => value !== "original")
						.map(([value, { label }]) => ({ label, value })),
				},
				{
					label: "Aspect Ratio",
					name: "aspectRatio",
					type: "select",
					defaultValue: "auto",
					options: Object.entries(GALLERY_ASPECT_RATIOS).map(([value, { label }]) => ({ label, value })),
				},
				{
					label: "Custom Ratio",
					name: "customAspectRatio",
					type: "text",
					admin: {
						placeholder: "21:9",
						description: "Width:height, like 21:9 or 5:4.",
						condition: (_, siblingData) => siblingData?.aspectRatio === "custom",
					},
					validate: (value: string | null | undefined, { siblingData }: { siblingData: Record<string, unknown> }) => {
						if (siblingData?.aspectRatio !== "custom") return true;
						return parseAspectRatio(value) ? true : "Enter a ratio like 21:9.";
					},
				},
			],
		},
	],
};
