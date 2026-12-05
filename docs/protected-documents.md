# Protected documents

GitHub Pages serves encrypted `.age` assets publicly. The browser asks for a passphrase and decrypts the selected document locally with `age-encryption`. Confidentiality depends on the encryption and passphrase strength. There is no server authorization or rate limit. `noindex` reduces indexing; it is not access control.

The document routes deliberately use German text and disable localization and the main layout. Preserve that separate delivery flow.

## Update workflow

```sh
cp .env.example .env.documents
# Set DOCUMENT_PASSWORD locally in .env.documents.
# Place source PDFs in private-documents/ with the configured filenames.
yarn documents:encrypt
```

| Ignored local source | Published encrypted artifact |
| --- | --- |
| `private-documents/Lebenslauf.pdf` | `public/protected-documents/lebenslauf.age` |
| `private-documents/Anschreiben.pdf` | `public/protected-documents/anschreiben.age` |

The mapping is defined in [protected-documents.ts](../app/config/protected-documents.ts). The script requires a non-empty `DOCUMENT_PASSWORD` and reads both PDFs. It writes the encrypted assets under `public/protected-documents`. Only encrypted outputs and the empty environment example belong in version control. `.env.documents` and `private-documents/` are ignored. Never include a real passphrase, plaintext or sensitive document metadata in tests, logs or commits.

```mermaid
flowchart LR
  PDF[Private PDF] --> Encrypt[Local age encryption]
  Secret[Local passphrase] --> Encrypt
  Encrypt --> Asset[Public encrypted asset]
  Asset --> Browser[Browser]
  Password[Visitor passphrase] --> Decrypt[Local decryption]
  Browser --> Decrypt
  Decrypt --> Download[PDF download]
```

## Browser behavior

The page fetches the encrypted asset using the configured deployment base path. Cancellation or an error returns to the home page. Successful decryption creates a PDF Blob, starts a download and returns home. The object URL is scheduled for revocation after one second. Tests use an artificial encrypted fixture and a public test passphrase. Real mobile download reliability still needs device verification before changing that timing.
