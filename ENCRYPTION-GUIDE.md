# Encrypted preservation exports

Encrypted export is optional and intended for private material. It uses standard Web Crypto primitives: AES-256-GCM and PBKDF2-HMAC-SHA-256 with 600,000 iterations, a cryptographically random 128-bit salt, and a fresh 96-bit nonce per operation. The iteration choice follows the current OWASP PBKDF2-HMAC-SHA-256 recommendation; NIST SP 800-132 recognizes PBKDF2 with an approved HMAC as a password-based derivation family.

The password is never written to LocalStorage, IndexedDB, URLs, reports, or logs. The user must retain it independently. Tampering, truncation, an invalid envelope, or an incorrect password must fail decryption; the app does not silently fall back to plaintext.
