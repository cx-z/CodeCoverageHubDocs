---
title: Getting started
description: Deploy the server, register a project and Cycle, integrate a mobile SDK, and verify your first coverage report.
---

# Getting started


This is the integration order for a new deployment. Component repositories own exact commands, configuration schemas and version compatibility. Choose compatible versions before building test packages.

## 1. Deploy the server

Follow the [server guide](../server/). Prepare readable application source, GitLab read access, a separate runtime directory and the correct analysis engine. Start the service, sign in at `/login/`, and open `/cycles/`.

The application repository under test is separate from the infrastructure repositories. Register its actual GitLab identity and local source location. A successful `/health` confirms HTTP reachability only.

## 2. Create a Cycle

Submit the registered application's GitLab MR URL in `/cycles/`. Retain the resulting `cycle_id` for the build tools. The server must be able to read the fixed Git objects required for analysis.

## 3. Integrate your platform

| Platform | Next steps |
| --- | --- |
| [iOS / LLVM](../ios/) | Integrate `CodeCoverageKit`, enable host coverage mapping, acquire compatible `coveragectl`, prepare → Archive → register |
| [Android / JaCoCo](../android/) | Build the runtime AAR and helper, configure the engine, prepare → build → register |

Build from a fixed source revision. Inject only the restricted upload credential into internal test metadata. Packaging credentials stay on the build machine. Changes to source or artifacts require a new build context.

## 4. Test and upload

Install the registered test package. Check Cycle / Build identity and service address in its SDK console. Exercise the intended changes, then upload explicitly. Startup and lifecycle collection save locally; they do not automatically send coverage.

Devices must reach the server's intranet address. On a phone, `127.0.0.1` refers to that phone. The current iOS SDK also restricts user-configured addresses; see its [configuration guide](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/Configuration.md).

## 5. Verify the report

Run receipt and analysis completion are separate events. Wait for a successful Cycle analysis, then inspect Build identity and line states. Use [troubleshooting](./faq) if data was accepted but no applicable report appears.

## 6. Add MR presentation

The [GitLab extension](../gitlab/) is optional. It requires compatible report APIs, authorized origins and anonymous read-only report endpoints inside the trusted deployment. It adds markers only after checking latest-diff and row identity.

## Completion checklist

- The registered application and MR resolve correctly.
- The correct engine and dependencies are available.
- The installed package matches its registered Build.
- Explicit uploads receive valid receipts and analysis succeeds.
- Web reports, and optionally the extension, show applicable evidence.

See [repositories and authoritative docs](../resources) for the detailed component instructions.
