import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.$client.migrate([
    `DROP TABLE IF EXISTS \`__new_media\`;`,
    `CREATE TABLE \`__new_media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric
  );
  `,
    `INSERT INTO \`__new_media\`("id", "alt", "updated_at", "created_at", "url", "thumbnail_u_r_l", "filename", "mime_type", "filesize", "width", "height", "focal_x", "focal_y") SELECT "id", "alt", "updated_at", "created_at", "url", "thumbnail_u_r_l", "filename", "mime_type", "filesize", "width", "height", "focal_x", "focal_y" FROM \`media\`;`,
    `DROP TABLE \`media\`;`,
    `ALTER TABLE \`__new_media\` RENAME TO \`media\`;`,
    `CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`,
    `CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`,
    `CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`,
  ])
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.$client.migrate([
    `DROP TABLE IF EXISTS \`__new_media\`;`,
    `CREATE TABLE \`__new_media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric
  );
  `,
    `INSERT INTO \`__new_media\`("id", "alt", "updated_at", "created_at", "url", "thumbnail_u_r_l", "filename", "mime_type", "filesize", "width", "height", "focal_x", "focal_y") SELECT "id", "alt", "updated_at", "created_at", "url", "thumbnail_u_r_l", "filename", "mime_type", "filesize", "width", "height", "focal_x", "focal_y" FROM \`media\`;`,
    `DROP TABLE \`media\`;`,
    `ALTER TABLE \`__new_media\` RENAME TO \`media\`;`,
    `CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`,
    `CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`,
    `CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`,
  ])
}
