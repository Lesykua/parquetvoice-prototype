/**
 * Human-readable name of the field-extraction model, shown on the capture
 * screen. Client-safe: no secrets, no server-only imports.
 *
 * Keep in sync with HF_TEXT_CANDIDATES in lib/hf-client.ts. The UI previously
 * hardcoded "Llama 3.1" and kept saying so for months after the code moved to
 * a different model — one constant so that cannot drift again.
 */
export const EXTRACTION_MODEL_LABEL = 'Gemma 3'
