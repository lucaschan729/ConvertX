# ConvertX fork

This repository is a fork of [C4illin/ConvertX](https://github.com/C4illin/ConvertX).

- Upstream project: <https://github.com/C4illin/ConvertX>
- License: GNU Affero General Public License v3.0 (see [LICENSE](LICENSE))
- This fork keeps the upstream license and attribution. Do not present the code as
  originally written by this fork.

## Changes in this fork

- Responsive header with a mobile menu and a skip link.
- Better focus states, reduced-motion support, and stronger button contrast.
- Upload directory creation and duplicate-file rejection on the server.
- Client-side duplicate and mixed-extension validation, file counts, byte sizes,
  and accessible progress/status messages.
- Results page: an empty state, a labeled progress bar, and download actions
  enabled once the requested outputs are available (delete/archive stay disabled
  until the job has finished converting).
- Cleanup of development logging.

## Build and run

See the upstream [README](README.md) for requirements and deployment. The usual
local development command is:

```bash
bun install
bun run dev
```

The production build is:

```bash
bun run build
```
