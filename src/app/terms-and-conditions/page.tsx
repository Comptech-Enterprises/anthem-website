import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The terms that apply when you use theanthem.in, including website content, enquiries, vendor submissions and liability.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditions() {
  return (
    <LegalPage title="Terms and" highlight="Conditions" updated="2026-12-30">
      <p>
        These terms apply to your use of theanthem.in, the website of Anthem (&ldquo;Anthem&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;), an integrated creative marketing agency based in New Delhi, India. By
        using the website, you agree to these terms. If you do not agree, please do not use it.
      </p>

      <h2>About this website</h2>
      <p>
        The website presents our work and services, including events and activations, retail, and Anthem Amplify. It is
        for general information. Nothing on it is a binding offer, quote or professional advice.
      </p>

      <h2>Using the website</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the website for anything unlawful, misleading or harmful;</li>
        <li>send false information, spam or harmful code through our forms;</li>
        <li>try to gain unauthorised access to the website or disrupt it;</li>
        <li>copy the website or collect its content in bulk without our written permission.</li>
      </ul>

      <h2>Enquiries and projects</h2>
      <p>
        Sending an enquiry does not create a contract between us. Every project is covered by its own written proposal
        or agreement, which sets out the scope, fees, timelines, cancellation terms and ownership of the work. If that
        agreement differs from these terms, the agreement applies to the project.
      </p>

      <h2>Vendor submissions</h2>
      <p>
        If you introduce your services to us, the details you share must be accurate and yours to share. A submission
        does not guarantee work, a reply or a place on any vendor list.
      </p>

      <h2>Job applications</h2>
      <p>
        Applying for a role, or sending us your portfolio, does not guarantee an interview or an offer. Please only
        send work that you have the right to share.
      </p>

      <h2>Content and ownership</h2>
      <p>
        The text, design, graphics, photos, videos and other content on this website belong to Anthem or are used with
        permission. Anthem&rsquo;s own properties, including Food Talk India and Explorers Club, also belong to us. You
        may view the website and share links to it. Please ask us in writing before you copy, change or use our content
        commercially.
      </p>
      <p>
        Client names, logos and trademarks belong to their owners. We show them to describe work we have done.
      </p>

      <h2>Work for alcohol brands</h2>
      <p>
        Some of our case studies feature events for alcohol brands. They are shown only as examples of our work and are
        meant for people of legal drinking age. We do not sell or promote the sale of alcohol through this website.
      </p>

      <h2>Links to other websites</h2>
      <p>
        We link to other websites for convenience. We do not control them and are not responsible for their content or
        practices.
      </p>

      <h2>Accuracy and availability</h2>
      <p>
        We try to keep the website accurate and up to date, but we provide it as it is and cannot promise that it will
        always be complete, error free or available. We may change or remove any part of it at any time.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, Anthem is not liable for any indirect or consequential loss that results from
        using this website or relying on its content. Nothing in these terms limits any liability that cannot be limited
        by law.
      </p>

      <h2>Privacy</h2>
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle the personal information you
        share with us.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India. The courts of New Delhi have exclusive jurisdiction over any
        dispute about them or this website.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The latest version will always be on this page, and using the
        website after a change means you accept it.
      </p>

      <h2>Contact us</h2>
      <p>
        For any question about these terms, use our <Link href="/contact">contact page</Link> or write to us at:
      </p>
      <p>
        <strong>Anthem</strong>
        <br />
        1st floor, 134, D Block Rd, Dr Ambedkar Colony,
        <br />
        Chhatarpur, New Delhi, Delhi 110074
      </p>
    </LegalPage>
  );
}
