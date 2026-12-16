import { Elysia } from "elysia";

import { BaseHtml } from "../components/base";
import { Header } from "../components/header";
import db from "../db/db";
import { Filename, Jobs } from "../db/types";
import { buildDownloadUrl } from "../helpers/buildDownloadUrl";
import { ALLOW_UNAUTHENTICATED, BRANDING, WEBROOT } from "../helpers/env";
import { DeleteIcon } from "../icons/delete";
import { DownloadIcon } from "../icons/download";
import { EyeIcon } from "../icons/eye";
import { userService } from "./user";

function ResultsArticle({
  job,
  files,
  outputPath,
}: {
  job: Jobs;
  files: Filename[];
  outputPath: string;
}) {
  const allFilesDone =
    files.length > 0 &&
    files.length >= job.num_files &&
    files.every((file) => file.status === "Done");
  const jobPending = job.status === "pending";
  const jobNotStarted = job.status === "not started";
  const isPending = jobPending || (jobNotStarted && !allFilesDone);
  const canDelete = job.status === "completed" || (allFilesDone && !jobPending);
  const tarEnabled = allFilesDone && !jobPending;
  const allEnabled = allFilesDone && !jobPending;
  const doneCount = files.filter((file) => file.status === "Done").length;
  const hasConversionFailed = files.some(
    (file) => file.status === "Failed, check logs" || file.status === "File type not supported",
  );
  const progressMax = Math.max(job.num_files, files.length);
  const progressValue =
    job.status === "completed" ? doneCount : allFilesDone && !jobPending ? progressMax : undefined;
  const pendingStyle = isPending ? "pointer-events: none;" : "";
  const pendingAttrs: { "aria-busy"?: string } = isPending ? { "aria-busy": "true" } : {};

  return (
    <article class="article">
      {hasConversionFailed && (
        <div
          role="alert"
          class="mb-4 rounded-md border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200"
        >
          <p class="font-medium">Some conversions failed.</p>
          <p class="mt-1">
            Check the status below. If a file is missing or unsupported, delete this job and upload
            the file again.
          </p>
          <a
            class="mt-2 inline-block text-red-100 underline hover:text-red-50"
            href={`${WEBROOT}/convert`}
          >
            Try again
          </a>
        </div>
      )}
      <div class="mb-4 flex items-center justify-between">
        <h1 class="text-xl">Results</h1>
        <div class="flex flex-row gap-4">
          <form action={`${WEBROOT}/delete/${job.id}`} method="POST">
            <button
              type="submit"
              style={pendingStyle}
              disabled={!canDelete}
              class="flex btn-secondary flex-row gap-2"
              {...pendingAttrs}
            >
              <DeleteIcon /> <p>Delete</p>
            </button>
          </form>
          {tarEnabled ? (
            <a
              style={pendingStyle}
              href={`${WEBROOT}/archive/${job.id}`}
              download={`converted_files_${job.id}.tar`}
              class="flex btn-primary flex-row gap-2"
              {...pendingAttrs}
            >
              <DownloadIcon /> <p>Tar</p>
            </a>
          ) : (
            <span
              style={pendingStyle}
              class="flex btn-secondary cursor-not-allowed flex-row gap-2 opacity-50"
              aria-busy={isPending ? "true" : undefined}
              title={isPending ? "Conversion in progress" : "All files must complete successfully"}
            >
              <DownloadIcon /> <p>Tar</p>
            </span>
          )}
          <button
            class={
              allEnabled
                ? "flex btn-primary flex-row gap-2"
                : "flex btn-primary cursor-not-allowed flex-row gap-2 opacity-40"
            }
            data-action="download-all"
            disabled={!allEnabled}
            aria-label="Download all converted files"
            title={
              allEnabled
                ? "Download all converted files"
                : "Wait for all conversions to finish successfully"
            }
          >
            <DownloadIcon /> <p>All</p>
          </button>
        </div>
      </div>
      <progress
        max={progressMax}
        value={progressValue}
        aria-label="Conversion progress"
        class={`
          mb-4 inline-block h-2 w-full appearance-none overflow-hidden rounded-full border-0
          bg-neutral-700 bg-none text-accent-500 accent-accent-500
          [&::-moz-progress-bar]:bg-accent-500
          [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:[background:none]
          [&[value]::-webkit-progress-value]:bg-accent-500
          [&[value]::-webkit-progress-value]:transition-[inline-size]
        `}
      />
      {files.length === 0 ? (
        <p class="p-4 text-neutral-400">No files are available for this job yet.</p>
      ) : (
        <table
          class={`
                w-full table-auto rounded-sm bg-neutral-900 text-left
                [&_td]:p-4
                [&_tr]:rounded-sm [&_tr]:border-b [&_tr]:border-neutral-800
              `}
        >
          <thead>
            <tr>
              <th
                class={`
                p-2
                sm:px-4
              `}
              >
                Converted File Name
              </th>
              <th
                class={`
                p-2
                sm:px-4
              `}
              >
                Status
              </th>
              <th
                class={`
                p-2
                sm:px-4
              `}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {files.map((file) => {
              const conversionFailed = ["Failed, check logs", "File type not supported"].includes(
                file.status,
              );

              return (
                <tr>
                  <td safe class="max-w-[20vw] truncate">
                    {file.output_file_name}
                  </td>
                  <td safe>{file.status}</td>
                  <td class="flex flex-row gap-4">
                    {conversionFailed ? (
                      <span class="text-neutral-500">Unavailable</span>
                    ) : (
                      <>
                        <a
                          class={`
                          text-accent-500 underline
                          hover:text-accent-400
                        `}
                          href={buildDownloadUrl(WEBROOT, outputPath, file.output_file_name)}
                        >
                          <EyeIcon />
                        </a>
                        <a
                          class={`
                          text-accent-500 underline
                          hover:text-accent-400
                        `}
                          href={buildDownloadUrl(WEBROOT, outputPath, file.output_file_name)}
                          download={file.output_file_name}
                        >
                          <DownloadIcon />
                        </a>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </article>
  );
}

export const results = new Elysia()
  .use(userService)
  .get(
    "/results/:jobId",
    async ({ params, set, cookie: { job_id }, user }) => {
      if (job_id?.value) {
        // Clear the job_id cookie since we are viewing the results
        job_id.remove();
      }

      const job = db
        .query("SELECT * FROM jobs WHERE user_id = ? AND id = ?")
        .as(Jobs)
        .get(user.id, params.jobId);

      if (!job) {
        set.status = 404;
        return {
          message: "Job not found.",
        };
      }

      const outputPath = `${user.id}/${params.jobId}/`;

      const files = db
        .query("SELECT * FROM file_names WHERE job_id = ?")
        .as(Filename)
        .all(params.jobId);

      return (
        <BaseHtml webroot={WEBROOT} title="ConvertX | Result">
          <>
            <Header
              webroot={WEBROOT}
              allowUnauthenticated={ALLOW_UNAUTHENTICATED}
              loggedIn
              branding={BRANDING}
            />
            <main
              id="main"
              class={`
                            w-full flex-1 px-2
                            sm:px-4
                          `}
            >
              <ResultsArticle job={job} files={files} outputPath={outputPath} />
            </main>
            <script src={`${WEBROOT}/results.js`} defer />
          </>
        </BaseHtml>
      );
    },
    { auth: true },
  )
  .post(
    "/progress/:jobId",
    async ({ set, params, cookie: { job_id }, user }) => {
      if (job_id?.value) {
        // Clear the job_id cookie since we are viewing the results
        job_id.remove();
      }

      const job = db
        .query("SELECT * FROM jobs WHERE user_id = ? AND id = ?")
        .as(Jobs)
        .get(user.id, params.jobId);

      if (!job) {
        set.status = 404;
        return {
          message: "Job not found.",
        };
      }

      const outputPath = `${user.id}/${params.jobId}/`;

      const files = db
        .query("SELECT * FROM file_names WHERE job_id = ?")
        .as(Filename)
        .all(params.jobId);

      return <ResultsArticle job={job} files={files} outputPath={outputPath} />;
    },
    { auth: true },
  );
