# GitHub CI report

Status: **CONFIGURED / NOT EXECUTED REMOTELY**.

`.github/workflows/ci.yml` uses `actions/checkout@v4`, `actions/setup-node@v4`, Node 22, npm cache, `npm ci`, least-privilege `contents: read`, and `npm run verify:production`. Branch protection and required checks must be enabled manually in GitHub; no remote settings are claimed as verified.
