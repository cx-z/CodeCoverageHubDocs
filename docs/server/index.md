---
title: Deploy the shared server
description: Configure CodeCoverageServer, register application projects, install analysis dependencies and separate runtime data from source.
---

# Deploy the shared server


[CodeCoverageServer](https://github.com/cx-z/CodeCoverageServer) receives Builds and Runs, dispatches separate LLVM / JaCoCo analysis, maintains Git mappings and serves Web / extension reports. Its Python / SQLite service currently targets trusted intranets.

## Deployment sequence

1. Read the selected version's [runtime deployment guide](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/runtime_deployment.md).
2. Copy `config/server.example.json` to machine-local `config/server.json`; configure a separate runtime root.
3. Prepare the project registry in that runtime root. Set the real application repository, GitLab project, platform / engine and allowed application identities.
4. Configure read-only GitLab / Git access and install the relevant analysis dependencies. Android requires a valid helper / JDK; iOS requires compatible LLVM tools.
5. Create the initial administrator while stopped, then start the server with `./start_coverage_server.sh`.
6. Sign in at `/login/`, open `/cycles/`, and submit a registered application's MR.

Follow [project registration](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/project_registry.md) and [daily workflow](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/daily_workflow.md) for exact configuration and account commands.

## Access boundaries

| Credential / access | Purpose |
| --- | --- |
| Web Session | Account and authorized Cycle workbench access |
| Packaging Token | Restricted build-machine registration operations |
| Run upload Token | Restricted device probe / Run submission |
| Server GitLab credential | Server-side read-only MR validation |
| Anonymous read-only endpoints | Optional trusted-network access required by the extension |

Keep privileged credentials off test devices and out of the public documentation repository. Enabling extension reads makes report data readable to reachable clients; restrict service exposure to the intended network. GitHub Pages hosts only this static documentation.

## What to verify

HTTP health, project registration, engine readiness, valid Build / Run receipt and successful analysis are distinct checks. New inputs enqueue asynchronous analysis. Check the latest successful report's identity and applicability when newer analysis fails.

Runtime data includes configuration, state, database, input artifacts, analysis and logs. Keep it outside source packages and Git. Use documented retention / cleanup tools; LLVM compaction rules do not authorize deletion of Android original inputs.

Continue with the [HTTP API](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/api.md), [runtime lifecycle](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/runtime_data_lifecycle.md) or [knowledge routing](https://github.com/cx-z/CodeCoverageServer/blob/main/knowledge/README.md).
