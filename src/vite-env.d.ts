/**
 * Vite environment type declarations.
 *
 * The reference below gives TypeScript access to import.meta.env values.
 */
/// <reference types="vite/client" />

/**
 * MAXWISS environment variables.
 *
 * Optional values must be checked before use because deployments may omit them.
 */
interface ImportMetaEnv {
  readonly VITE_BASE_PATH?: string
  readonly VITE_CONTACT_ENDPOINT?: string
}

/**
 * Import metadata shape.
 *
 * The env property is typed by the interface above.
 */
interface ImportMeta {
  readonly env: ImportMetaEnv
}
