import { existsSync, mkdirSync } from "node:fs";

import { Elysia, t } from "elysia";
import sanitize from "sanitize-filename";

import db from "../db/db";
import { WEBROOT } from "../helpers/env";
import { uploadsDir } from "../index";
import { userService } from "./user";

export const upload = new Elysia().use(userService).post(
  "/upload",
  async ({ body, redirect, user, cookie: { jobId } }) => {
    if (!jobId?.value) {
      return redirect(`${WEBROOT}/`, 302);
    }

    const existingJob = await db
      .query("SELECT * FROM jobs WHERE id = ? AND user_id = ?")
      .get(jobId.value, user.id);

    if (!existingJob) {
      return redirect(`${WEBROOT}/`, 302);
    }

    const userUploadsDir = `${uploadsDir}${user.id}/${jobId.value}/`;

    if (body?.file) {
      const files = Array.isArray(body.file) ? body.file : [body.file];
      mkdirSync(userUploadsDir, { recursive: true });

      const entries = files.map((file) => {
        const sanitizedFileName = sanitize(file.name);
        if (!sanitizedFileName) {
          return { file, name: "", path: "" };
        }
        return { file, name: sanitizedFileName, path: `${userUploadsDir}${sanitizedFileName}` };
      });

      const existing = entries.find((entry) => entry.path && existsSync(entry.path));
      if (existing) {
        return Response.json(
          { error: `A file named "${existing.name}" already exists in this job.` },
          { status: 409 },
        );
      }

      for (const entry of entries) {
        if (entry.path) await Bun.write(entry.path, entry.file);
      }
    }

    return {
      message: "Files uploaded successfully.",
    };
  },
  { body: t.Object({ file: t.Files() }), auth: true },
);
