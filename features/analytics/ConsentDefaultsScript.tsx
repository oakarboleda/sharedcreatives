import { CONSENT_DEFAULTS_SCRIPT } from "./consent"

/**
 * Must run before gtm.js so Consent Mode defaults are denied until the visitor accepts.
 */
export function ConsentDefaultsScript() {
  return <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS_SCRIPT }} />
}
