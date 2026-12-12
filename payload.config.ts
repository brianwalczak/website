import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor, LinkFeature, BlocksFeature, CodeBlock, UploadFeature } from "@payloadcms/richtext-lexical";
import { IMAGE_SIZES } from "@/lib/constants";
import { defaultLanguages } from "@/lib/codeLanguages";
import { GalleryBlock } from "./blocks/Gallery";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import crypto from "crypto";
import sharp from "sharp";

// https://github.com/payloadcms/payload/issues/14443#issuecomment-3476915013
import { Users } from "./collections/Users";
import { Posts } from "./collections/Posts";
import { Media } from "./collections/Media";
import { Projects } from "./collections/Projects";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
	admin: {
		user: Users.slug,
		importMap: {
			baseDir: path.resolve(dirname),
		},
	},
	collections: [Users, Posts, Media, Projects],
	editor: lexicalEditor({
		features: ({ defaultFeatures }) => [
			...defaultFeatures.filter((feature) => feature.key !== "link" && feature.key !== "upload"),
			LinkFeature({ disableAutoLinks: true }),
			UploadFeature({
				collections: {
					media: {
						fields: [
							{
								label: "Size",
								name: "size",
								type: "select",
								defaultValue: "original",
								options: Object.entries(IMAGE_SIZES).map(([value, { label }]) => ({ label, value })),
							},
						],
					},
				},
			}),
			BlocksFeature({
				blocks: [CodeBlock({ languages: defaultLanguages, defaultLanguage: "plaintext" }), GalleryBlock],
			}),
		],
	}),
	secret: process.env.PAYLOAD_SECRET || crypto.randomBytes(64).toString("hex"),
	typescript: {
		outputFile: path.resolve(dirname, "payload-types.ts"),
	},
	db: sqliteAdapter({
		client: {
			url: process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || "",
			authToken: process.env.TURSO_AUTH_TOKEN || undefined,
		},
	}),
	email:
		process.env.EMAIL_ENABLED === "true"
			? nodemailerAdapter({
					defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || process.env.EMAIL_USERNAME || "",
					defaultFromName: process.env.EMAIL_FROM_NAME || "Payload",
					transportOptions: {
						host: process.env.EMAIL_HOST,
						port: Number(process.env.EMAIL_PORT) || 587,
						auth: {
							user: process.env.EMAIL_USERNAME,
							pass: process.env.EMAIL_PASSWORD,
						},
					},
				})
			: undefined,
	sharp,
	plugins:
		process.env.BLOB_READ_WRITE_TOKEN !== undefined
			? [
					// only enable if connected to Vercel project
					vercelBlobStorage({
						enabled: true,
						collections: { media: true },
						token: process.env.BLOB_READ_WRITE_TOKEN,
					}),
				]
			: [],
});
