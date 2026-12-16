import { version } from "../../package.json";

export const BaseHtml = ({
  children,
  title = "ConvertX",
  webroot = "",
}: {
  children: JSX.Element;
  title?: string;
  webroot?: string;
}) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta
        name="description"
        content="Convert files between images, videos, audio, PDFs, Office documents, ebooks, and more."
      />
      <meta name="webroot" content={webroot} />
      <title safe>{title}</title>
      <link rel="stylesheet" href={`${webroot}/generated.css`} />
      <link rel="apple-touch-icon" sizes="180x180" href={`${webroot}/apple-touch-icon.png`} />
      <link rel="icon" type="image/png" sizes="32x32" href={`${webroot}/favicon-32x32.png`} />
      <link rel="icon" type="image/png" sizes="16x16" href={`${webroot}/favicon-16x16.png`} />
      <link rel="manifest" href={`${webroot}/site.webmanifest`} />
    </head>
    <body class={`flex min-h-screen w-full flex-col bg-neutral-900 text-neutral-200`}>
      <a href="#main" class="skip-link">
        Skip to content
      </a>
      {children}
      <footer class="w-full border-t border-neutral-700/60">
        <div class="mx-auto w-full max-w-4xl p-4 text-center text-sm text-neutral-400">
          <span>Powered by </span>
          <a
            href="https://github.com/C4illin/ConvertX"
            class="text-neutral-300 hover:text-accent-400"
          >
            ConvertX{" "}
          </a>
          <span safe>v{version || ""}</span>
          <span class="mx-2">·</span>
          <a
            href="https://github.com/C4illin/ConvertX/blob/main/LICENSE"
            class="text-neutral-300 hover:text-accent-400"
          >
            AGPL-3.0
          </a>
        </div>
      </footer>
    </body>
  </html>
);
