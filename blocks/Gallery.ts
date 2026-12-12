import type { Block } from "payload";
import { IMAGE_SIZES } from "@/lib/constants";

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
			label: "Size",
			name: "size",
			type: "select",
			defaultValue: "full",
			// "original" only makes sense for a single image, a gallery is always a fixed frame
			options: Object.entries(IMAGE_SIZES)
				.filter(([value]) => value !== "original")
				.map(([value, { label }]) => ({ label, value })),
		},
	],
};
