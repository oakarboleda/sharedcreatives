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
    <LegalDocument title="Privacy Notice" updated="December 8, 2026">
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
      <h3>Analytics consent preference</h3>
      <p>
        If Google Tag Manager is enabled for this Site, your Accept or Reject choice for analytics is stored in local
        storage under the key <code>scc-analytics-consent</code> so we can honor it on later visits.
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
      <h3>Analytics (optional)</h3>
      <p>
        When analytics is enabled for this Site, Google Tag Manager (container <code>GTM-5HTSXG6Q</code>) loads with
        Google Consent Mode defaults that deny analytics and advertising storage. After you Accept, Consent Mode is
        updated so Google Analytics measurement tags may set cookies and process device and usage data such as
        approximate location derived from IP, device/browser type, pages viewed, and similar measurement signals. If you
        Reject (or have not chosen yet), analytics storage stays denied. We use this only to understand Site traffic and
        improve the marketing Site—not for advertising or remarketing. Google LLC and, where applicable, Google Ireland
        Limited act as processors for this measurement. Data may be processed in the United States or other countries
        where Google operates.
      </p>

      <h2>Cookies and similar technologies</h2>
      <p>
        Functional theme preference does not require consent. The Google Tag Manager script may load so the tag can be
        present on the page, but analytics cookies and storage remain off until you Accept (Consent Mode). Advertising
        storage remains denied. You can change your choice later using Cookie settings in the Site footer (shown when
        analytics is enabled) or by clearing this Site&apos;s data in your browser.
      </p>
      <p>Inventory of cookies and similar technologies:</p>
      <ul>
        <li>
          <strong>scc-theme (local storage)</strong> — Purpose: remember light/dark theme. Provider: first party.
          Lifetime: until cleared by you or the browser. Category: functional.
        </li>
        <li>
          <strong>scc-analytics-consent (local storage)</strong> — Purpose: remember Accept or Reject for analytics.
          Provider: first party. Lifetime: until cleared by you or the browser. Category: functional (consent record).
        </li>
        <li>
          <strong>Google Analytics cookies (for example _ga, _ga_*)</strong> — Purpose: measure Site visits and
          engagement after consent. Provider: Google via Google Tag Manager. Lifetime: per Google&apos;s analytics
          cookie periods (often up to about two years for _ga). Category: analytics (optional). Set only after Accept.
        </li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>Respond to project and pricing inquiries you send.</li>
        <li>Operate, secure, and troubleshoot the Site.</li>
        <li>Remember your theme preference on this device.</li>
        <li>If you Accept analytics, measure and improve how the Site is used.</li>
        <li>Remember and apply your analytics consent choice.</li>
      </ul>
      <p>
        We do not sell personal information as a business practice of this Site. Analytics sharing with Google is for
        measurement of this Site only, not for selling your information to unrelated third parties for their marketing.
      </p>

      <h2>Sharing</h2>
      <p>
        Inquiry emails are received by Shared Creatives Collective at the contact address above and may be visible to
        people who handle inbound mail. Hosting, email, and infrastructure providers may process technical or message
        data as needed to provide their services. When analytics is enabled and you have accepted, Google processes
        measurement data as described above. We do not share inquiry content with unrelated third parties for their
        marketing.
      </p>

      <h2>Retention</h2>
      <p>
        Theme and consent preferences remain in your browser until you clear site data or change them. Google Analytics
        retention follows the property settings in Google Analytics (confirm with the owner). Emails and related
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
        detail to locate your request. We will not discriminate against you for exercising privacy rights.
      </p>
      <p>
        For optional analytics: Accept or Reject in the cookie banner; reopen Cookie settings in the footer to change
        your mind. Clearing site data also removes the stored consent choice. If you use a recognized browser-based
        opt-out preference signal for sale/sharing of personal information, we do not sell or share personal information
        for cross-context behavioral advertising via this Site; analytics remains off unless you Accept.
      </p>

      <h2>Children</h2>
      <p>The Site is directed to businesses and adults. It is not intended for children under 13.</p>

      <h2>International visitors</h2>
      <p>
        If you access the Site from outside the United States, your information may be processed in the United States or
        other locations where our providers (including Google, when analytics is accepted) operate.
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
