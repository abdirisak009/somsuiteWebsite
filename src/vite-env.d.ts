/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** @deprecated use NEXT_PUBLIC_API_BASE_URL for Next.js */
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
