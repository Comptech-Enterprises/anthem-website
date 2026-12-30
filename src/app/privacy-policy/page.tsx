import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What information Anthem collects through theanthem.in, how we use it, who we share it with and the choices you have.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy" highlight="Policy" updated="2026-12-30">
      <p>
        Anthem (&ldquo;Anthem&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is an integrated creative marketing agency
        based in New Delhi, India. This policy explains what personal information we collect through theanthem.in, why
        we collect it and the choices you have. It covers this website only.
      </p>

      <h2>Information we collect</h2>
      <p>We collect the information you choose to give us:</p>
      <ul>
        <li>
          <strong>Enquiries:</strong> your name, email address, phone number, company name and the message you send
          through our enquiry and contact forms.
        </li>
        <li>
          <strong>Vendor submissions:</strong> your name, business name, email address, phone number, city, website or
          Instagram link, and details of your work and services.
        </li>
        <li>
          <strong>Job applications:</strong> your portfolio, contact details and anything else you include when you
          email us about a role.
        </li>
      </ul>
      <p>
        We also collect some information automatically when you visit, such as the pages you view, how you reached the
        site, your approximate location, and your device and browser type.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your enquiry and prepare ideas, proposals or quotes.</li>
        <li>To plan and deliver the projects you engage us for.</li>
        <li>To review vendors and contact them about suitable work.</li>
        <li>To consider job applications.</li>
        <li>To understand how the website is used and improve it.</li>
        <li>To keep the website secure and meet our legal obligations.</li>
      </ul>
      <p>
        We use your details for the purpose you shared them for, with your consent or as the law otherwise allows.
      </p>

      <h2>Cookies and analytics</h2>
      <p>
        We use Google Analytics to understand how visitors find and use the website. It sets cookies and sends usage
        information to Google. You can block or delete cookies in your browser settings, or use the{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
          Google Analytics opt-out add-on
        </a>
        . The website will still work.
      </p>

      <h2>Who we share it with</h2>
      <p>We do not sell your personal information. We share it only with:</p>
      <ul>
        <li>
          <strong>Service providers</strong> that help us run the website and our business. These include Zoho, which
          stores enquiries, Google, which provides analytics and stores vendor submissions, and our website hosting
          providers.
        </li>
        <li>
          <strong>Project partners</strong>, such as venues or production teams, when a project you have engaged us
          for needs it.
        </li>
        <li>
          <strong>Authorities or advisers</strong>, when the law requires it or to protect our legal rights.
        </li>
      </ul>
      <p>Some of these providers may store or process information outside India.</p>

      <h2>How long we keep it</h2>
      <p>
        We keep personal information for as long as we need it for the purposes above, or for as long as the law
        requires. After that, we delete it or make it anonymous.
      </p>

      <h2>How we protect it</h2>
      <p>
        The website uses an encrypted connection, and we take reasonable steps to protect the information we hold. No
        website or online service is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>Your rights and choices</h2>
      <p>
        Under applicable Indian law, including the Digital Personal Data Protection Act, 2023 as it comes into force,
        you may ask us to:
      </p>
      <ul>
        <li>tell you what personal information we hold about you;</li>
        <li>correct or update it;</li>
        <li>delete it, unless we need to keep it by law;</li>
        <li>stop using it, by withdrawing your consent.</li>
      </ul>
      <p>
        You can also raise a complaint with us about how your information is handled. We may need to confirm your
        identity before we act on a request.
      </p>

      <h2>Children</h2>
      <p>
        This website is meant for businesses and adults. We do not knowingly collect personal information from anyone
        under 18. If you think a child has shared information with us, please tell us so we can delete it.
      </p>

      <h2>Links to other websites</h2>
      <p>
        Our website links to other sites, including Food Talk India, Instagram and LinkedIn. Their own privacy
        policies apply when you visit them.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The latest version will always be on this page, with the date it
        was last updated.
      </p>

      <h2>Contact us</h2>
      <p>
        For any question, request or complaint about your personal information, use our{" "}
        <Link href="/contact">contact page</Link> or write to us at:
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
