/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Base URL of the Java REST API — server-side only, never PUBLIC_ */
  readonly API_BASE_URL: string;
  /** API base for browser islands (cart). PUBLIC_ = visible in the client bundle. */
  readonly PUBLIC_API_URL: string;
  /** Disable storefront cart and checkout when set to false. */
  readonly PUBLIC_CART_ENABLED: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
