import { type Metadata } from "next"

import { LegalDocument } from "@/features/legal"

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Shared Creatives Collective handles information on sharedcreatives.com.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/privacy",
  },
}

export default function PrivacyPage() {
  return (
    <LegalDocument title="Privacy Notice" updated="December 7, 2026">
      <p>
        This notice describes privacy practices observed on the Shared Creatives Collective marketing website (the
        &quot;Site&quot;) as of the date above. It is a draft for owner and counsel review and must be updated if
        practices change. Contact: <a href="mailto:hello@sharedcreatives.com">hello@sharedcreatives.com</a>.
      </p>

      <h2>Who we are</h2>
      <p>
        Shared Creatives Collective operates this Site to describe services and receive project inquiries. Legal entity
        details, registered address, and any cooperative or company registration should be confirmed by counsel before
        publication as definitive statements.
      </p>

      <h2>Information we collect</h2>
      <h3>Information you choose to send</h3>
      <p>
        The Site includes inquiry forms that may ask for your name, work email address, and a description of what you
        need built. As implemented, submitting a form opens your email client with a prefilled message to{" "}
        <a href="mailto:hello@sharedcreatives.com">hello@sharedcreatives.com</a>. The Site does not currently transmit
        that form data to our servers. If you send email, your message is processed through your email provider and
        received in our inbox.
      </p>
      <h3>Theme preference</h3>
      <p>
        If you use the theme control, the Site stores a light/dark preference in your browser&apos;s local storage under
        the key <code>scc-theme</code>. This is a functional preference only.
      </p>
      <h3>Technical and hosting data</h3>
      <p>
        When the Site is hosted (for example on a cloud host), the host and related infrastructure may automatically
        process technical data such as IP address, request timestamps, user agent, requested URLs, and diagnostic
        telemetry needed to operate and secure the service. Exact processors depend on the production host. When
        application performance monitoring is enabled, the Site may send server-side operational telemetry (for example
        request timing, error traces, and host metrics) to a processor such as New Relic. That monitoring is configured
        on the server only; this Site does not load a New Relic browser or session-replay agent as of this notice.
      </p>

      <h2>Cookies and similar technologies</h2>
      <p>
        As of this audit date, the Site code does not set first-party advertising or analytics cookies. The only similar
        technology intentionally used by the Site itself is local storage for theme preference (see above). No cookie
        consent banner is shown because no optional tracking technologies were found in the product code. If marketing
        analytics, ads, or non-essential cookies are added later, this notice and consent/opt-out controls must be
        updated before those technologies load.
      </p>
      <p>Inventory of similar technologies observed:</p>
      <ul>
        <li>
          <strong>scc-theme (local storage)</strong> — Purpose: remember light/dark theme. Provider: first party.
          Lifetime: until cleared by you or the browser. Category: functional.
        </li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>Respond to project and pricing inquiries you send.</li>
        <li>Operate, secure, and troubleshoot the Site.</li>
        <li>Remember your theme preference on this device.</li>
      </ul>
      <p>We do not sell personal information as a business practice of this Site.</p>

      <h2>Sharing</h2>
      <p>
        Inquiry emails are received by Shared Creatives Collective at the contact address above and may be visible to
        people who handle inbound mail. Hosting, email, and infrastructure providers may process technical or message
        data as needed to provide their services. We do not share inquiry content with unrelated third parties for their
        marketing.
      </p>

      <h2>Retention</h2>
      <p>
        Theme preference remains in your browser until you clear site data or change themes. Emails and related
        correspondence are retained as long as needed for business communications, legal obligations, or dispute
        resolution, then deleted or archived according to internal practice (to be confirmed by the owner).
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable administrative and technical measures appropriate to a marketing site. No method of
        transmission or storage is fully secure.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        Depending on where you live (including U.S. state privacy laws that may apply), you may have rights to access,
        correct, delete, or obtain information about certain personal data, and to appeal a denial. To exercise a
        privacy request, email <a href="mailto:hello@sharedcreatives.com">hello@sharedcreatives.com</a> with enough
        detail to locate your request. We will not discriminate against you for exercising privacy rights. If you use a
        recognized browser-based opt-out preference signal for sale/sharing of personal information, we currently do not
        sell or share personal information for cross-context behavioral advertising via this Site.
      </p>

      <h2>Children</h2>
      <p>The Site is directed to businesses and adults. It is not intended for children under 13.</p>

      <h2>International visitors</h2>
      <p>
        If you access the Site from outside the United States, your information may be processed in the United States or
        other locations where our providers operate.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this notice when practices or laws change. The &quot;Last updated&quot; date will change when we
        do.
      </p>

      <h2>Contact</h2>
      <p>
        Privacy questions and requests: <a href="mailto:hello@sharedcreatives.com">hello@sharedcreatives.com</a>.
      </p>
    </LegalDocument>
  )
}
