# Restore guide

Restore is intentionally staged and conservative. Select a JSON checkpoint at `/preservation/restore/preview`; the preview validates the manifest and reports incoming, existing, and potentially conflicting counts without writing live records.

The current frontend foundation does not apply canonical source replacements or silently overwrite browser repositories. Canonical source restoration must go through an explicit, validated local CLI workflow. Cross-origin restoration requires a user-selected export from the correct origin. Unsupported future schema versions and unsafe paths must fail closed.

Before any future destructive replacement, create and verify a pre-restore backup. Do not treat a standard browser download as verified durable storage.
