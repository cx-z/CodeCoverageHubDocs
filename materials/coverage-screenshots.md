# Coverage screenshot sources and regeneration

These materials are real Chrome captures of GitLabCoverageExtension and the corresponding CodeCoverageServer Web report, using existing completed iOS / LLVM analysis from an internal application. The owner explicitly authorized using the private project after redaction. No verified standalone public application with a real GitLab MR and corresponding report was available in the inspected SDK/site resources. Diagnostic fixtures, simulated GitLab DOM and artificial coloring were excluded. Do not describe the private application as a public sample.

## Published assets

| Asset in `docs/public/screenshots/` | Preserved evidence |
| --- | --- |
| `ios-gitlab-lines.webp` | Real MR new-side gutter: line 64 covered, 69/81/82 partially covered, 75 not measurable. Cropped from the actual latest MR diff. |
| `ios-web-evidence.webp` | Corresponding file's real line states and source labels. Current Build at 39; Historical Inheritance at 64/87; partial at 69/81/82/89. |
| `ios-web-report.webp` | Completed Web current-MR summary, uncovered-only control and the same file detail. |

The Web and extension summary counts were equal, and the selected file's states and MR tooltip provenance were checked against Web. Images preserve the measured values and actual marker colors; all covering rectangles are neutral privacy masks, never coverage annotations. The label “Source code redacted” is an editorial privacy label. The report is a current MR projection; formal Build evidence is a separately labeled view with potentially different denominator. These captures use an existing report, not a newly performed device run or a before/after demonstration. They do not prove Android acceptance.

## Reusable capture procedure

1. Prefer a standalone public example when a genuine instrumented Build, explicit device upload, completed analysis and actual GitLab MR are available. Do not use fixtures as a substitute for real results. Otherwise obtain explicit authorization for a private project's sanitized captures, as for this set.
2. In Chrome, open the **latest full MR diff**, not a commit-only or historical version. Wait for the installed extension to report identity verified. Follow its full-report link to the corresponding Cycle Web report. Do not alter DOM, API responses, line colors or measured data.
3. Confirm successful analysis and matching MR revision/Cycle. Select a file with both positive and incomplete evidence. Compare its line states and evidence-source tooltip labels between MR and Web. Record only non-sensitive interpretive facts in public documentation.
4. Use ordinary Chrome screenshots. Keep original screenshots in a **private directory outside this repository**. For this capture layout the MR image is 2552 × 1247 and Web 2552 × 1303; new captures require visual review and revised rectangles if layout differs.
5. Prepare an isolated Python environment with Python 3.9+ and `Pillow==11.3.0`. Put the originals there as `mr-raw.jpg` and `web-raw.jpg`. From the website repository root run:

   ```sh
   python scripts/redact-coverage-screenshots.py /absolute/private/captures docs/public/screenshots
   ```

   The script crops and paints opaque masks over source, paths, IDs, commits and dates. It exports flattened WebP without source metadata. It never reads runtime configuration or contacts the service. Geometry checks only guard against accidental use of a different image size; they are not a privacy audit.
6. Visually review **every output at full size**. Check edges for partial characters; remove all private hostnames/URLs, project/person names, source text, paths, device IDs, Build/Cycle IDs, commit hashes and timestamps. Crop browser chrome and irrelevant UI. Never commit originals, logs, API payloads, HTML, profiles, artifacts or credentials. Do not publish a private source link.
7. Update both languages' captions/alt text to match the visible states. Build the website and inspect desktop/mobile Chrome under `/CodeCoverageHubDocs/`, including full-size image links, language switching and search. Recheck the public assets after deployment.

Public reproduction is limited: the private application's inputs are intentionally unavailable. The script reproduces only the redaction/export step from authorized private captures, not the measurement. A replayable public example and Android screenshots remain separate work. Implementation references: [server report workflow](https://github.com/cx-z/CodeCoverageServer/blob/main/knowledge/workflows/coverage_report.md) and [extension states and identity validation](https://github.com/cx-z/GitLabCoverageExtension#coverage-states).
