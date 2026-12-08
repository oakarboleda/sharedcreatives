import { type Metadata } from "next"

import { LegalDocument } from "@/features/legal"

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Shared Creatives Collective website — draft for counsel review.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/terms",
  },
}

export default function TermsPage() {
  return (
    <LegalDocument title="Terms of Use" updated="December 7, 2026">
      <p>
        These Terms of Use (&quot;Terms&quot;) are a draft for owner and counsel review. They govern access to and use
        of the Shared Creatives Collective website (the &quot;Site&quot;). By using the Site, you agree to these Terms.
        If you do not agree, do not use the Site. Contact:{" "}
        <a href="mailto:hello@sharedcreatives.com">hello@sharedcreatives.com</a>.
      </p>

      <h2>Who we are</h2>
      <p>
        References to &quot;Shared Creatives,&quot; &quot;we,&quot; or &quot;us&quot; mean the operator of this Site.
        Branding that uses words such as &quot;collective,&quot; &quot;cooperative,&quot; or &quot;shared
        ownership&quot; describes our intended working philosophy unless and until counsel confirms a specific legal
        entity or cooperative status. Nothing on the Site alone creates a partnership, joint venture, employment, or
        membership relationship with you.
      </p>

      <h2>The Site is informational</h2>
      <p>
        Content on the Site — including service descriptions, timelines, budgets, FAQs, and portfolio references — is
        for general information. Pricing figures are typical ranges or starting points, not fixed-price offers, unless
        we later agree otherwise in a signed statement of work or contract.
      </p>

      <h2>No professional advice</h2>
      <p>
        Site content is not legal, financial, tax, or other professional advice. You are responsible for decisions you
        make based on information on the Site.
      </p>

      <h2>Inquiries</h2>
      <p>
        Forms or mailto links on the Site let you contact us about potential work. Submitting an inquiry does not create
        a client relationship or obligate either party to proceed. Any engagement terms, fees, deliverables, IP
        ownership, confidentiality, and warranties will be set out in a separate written agreement.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The Site&apos;s design, text, graphics, logos, and other materials are owned by Shared Creatives or used with
        permission. You may view and temporarily store pages for personal or internal business evaluation. You may not
        copy, scrape, reverse engineer, or reuse Site materials for competing marketing without prior written consent,
        except as allowed by law.
      </p>
      <p>
        Project names and case references appear with the understanding that client and contributor permissions have
        been or will be confirmed by the owner before relying on them publicly. Third-party names and marks belong to
        their owners.
      </p>

      <h2>Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Use the Site in any way that violates applicable law.</li>
        <li>Attempt unauthorized access to the Site, related systems, or other users&apos; data.</li>
        <li>Probe, scan, or load-test the Site without our prior written consent.</li>
        <li>Send malware, spam, or deceptive content through Site contact channels.</li>
        <li>Misrepresent your identity or affiliation when contacting us.</li>
      </ul>

      <h2>Third-party services and links</h2>
      <p>
        The Site may link to third-party sites or rely on hosting and infrastructure providers. We are not responsible
        for third-party content, policies, or availability.
      </p>

      <h2>Disclaimer of warranties</h2>
      <p>
        THE SITE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, WHETHER
        EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT, TO THE
        MAXIMUM EXTENT PERMITTED BY LAW.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, SHARED CREATIVES AND ITS CONTRIBUTORS WILL NOT BE LIABLE FOR ANY
        INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, DATA, OR BUSINESS,
        ARISING FROM YOUR USE OF THE SITE. OUR TOTAL LIABILITY FOR CLAIMS ARISING OUT OF THE SITE WILL NOT EXCEED ONE
        HUNDRED U.S. DOLLARS (US $100).
      </p>

      <h2>Indemnity</h2>
      <p>
        You will defend and indemnify Shared Creatives against claims arising from your misuse of the Site or violation
        of these Terms, to the extent permitted by law.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms are governed by the laws of the State of Minnesota, USA, without regard to conflict-of-law rules,
        except where mandatory consumer protections apply. Courts located in Minnesota will have exclusive jurisdiction
        over disputes arising from these Terms or the Site, unless applicable law requires otherwise.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these Terms by posting a revised version on the Site. Continued use after changes means you accept
        the updated Terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these Terms: <a href="mailto:hello@sharedcreatives.com">hello@sharedcreatives.com</a>.
      </p>
    </LegalDocument>
  )
}
