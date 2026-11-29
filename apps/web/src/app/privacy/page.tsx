import type { Metadata } from "next";
import Link from "next/link";

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "Content Management";
const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "support@example.com";

export const metadata: Metadata = {
  title: `Privacy Policy | ${appName}`,
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="muted">Last updated: November 30, 2026</p>

      <h2>1. Information We Collect</h2>
      <p>
        When you authorize {appName} with YouTube (Google), TikTok, or Instagram
        (Meta), we store only the information needed to provide the requested
        features:
      </p>
      <ul>
        <li>Basic account identifiers and display name from the platform.</li>
        <li>OAuth access tokens, refresh tokens, and granted scopes.</li>
        <li>
          Content metadata and analytics data fetched on your behalf when you
          use publishing or reporting features.
        </li>
      </ul>

      <h2>2. How We Use Information</h2>
      <p>
        We use collected data exclusively to authenticate your connected
        accounts, publish content you initiate, and display analytics to you. We
        do not sell your personal data or share it with third-party advertisers.
      </p>

      <h2>3. Google API Services User Data Policy</h2>
      <p>
        {appName}&apos;s use and transfer to any other app of information
        received from Google APIs will adhere to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
      <p>
        You can review Google&apos;s Privacy Policy at{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noreferrer"
        >
          https://policies.google.com/privacy
        </a>{" "}
        and revoke access at any time via{" "}
        <a
          href="https://myaccount.google.com/permissions"
          target="_blank"
          rel="noreferrer"
        >
          Google Account Permissions
        </a>
        .
      </p>

      <h2>4. Data Retention and Deletion</h2>
      <p>
        OAuth tokens are retained only while your account remains connected. You
        may request deletion of all stored data at any time by following our{" "}
        <Link href="/data-deletion">User Data Deletion</Link> instructions.
      </p>

      <h2>5. Contact</h2>
      <p>
        For privacy inquiries, contact{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
    </>
  );
}
