import type { Metadata } from "next";

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "Content Management";
const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "support@example.com";

export const metadata: Metadata = {
  title: `Terms of Service | ${appName}`,
};

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p className="muted">Last updated: November 30, 2026</p>

      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing or using {appName}, you agree to be bound by these Terms of
        Service. If you do not agree, do not use the service.
      </p>

      <h2>2. Description of Service</h2>
      <p>
        {appName} enables authorized users to connect their YouTube, TikTok, and
        Instagram accounts via official OAuth flows to upload or schedule
        content and view channel analytics.
      </p>

      <h2>3. Third-Party Platform Terms</h2>
      <p>
        When you connect third-party accounts, your use is also governed by
        those platforms&apos; terms and policies, including:
      </p>
      <ul>
        <li>
          <a
            href="https://www.youtube.com/t/terms"
            target="_blank"
            rel="noreferrer"
          >
            YouTube Terms of Service
          </a>
        </li>
        <li>
          <a
            href="https://www.tiktok.com/legal/terms-of-service"
            target="_blank"
            rel="noreferrer"
          >
            TikTok Terms of Service
          </a>
        </li>
        <li>
          <a
            href="https://help.instagram.com/581066165581870"
            target="_blank"
            rel="noreferrer"
          >
            Instagram Terms of Use
          </a>
        </li>
      </ul>

      <h2>4. User Responsibilities</h2>
      <p>
        You are solely responsible for the content you publish through {appName}{" "}
        and for keeping your account credentials secure. You agree not to misuse
        connected platform APIs or violate any applicable laws or platform
        guidelines.
      </p>

      <h2>5. Termination &amp; Revocation</h2>
      <p>
        You may disconnect your accounts and stop using the service at any time.
        We reserve the right to suspend access if these terms are violated.
      </p>

      <h2>6. Contact</h2>
      <p>
        Questions about these Terms can be sent to{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
    </>
  );
}
