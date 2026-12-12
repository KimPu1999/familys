# Preservation archive format v1

The current portable checkpoint is UTF-8 JSON. Its top-level `manifest` contains `archiveId`, `archiveFormatVersion`, `createdAt`, `backupType`, `sourceScopes`, `selectedModules`, `schemaVersions`, `recordCounts`, `resourceInventory`, `dependencyManifest`, `privacyClassification`, `fileEntries`, `integrityAlgorithm`, `coverageStatus`, `missingResources`, and `excludedResources`.

Paths are relative UTF-8 paths. Absolute paths, `..`, `.` segments, backslashes, NUL bytes, duplicate paths, invalid sizes, and unsupported algorithms are rejected. `fileEntries` are non-self-referential: the manifest payload is hashed before the entry list is appended. A manifest checksum alone does not establish archive authorship.

Encrypted JSON uses an envelope containing only versioned algorithm/KDF parameters, salt, nonce, and base64 ciphertext. AES-GCM authentication must succeed before decrypted JSON is parsed. Ordinary JSON is not encrypted, and this Phase 29 foundation does not yet claim ZIP streaming or large-file archive support.
