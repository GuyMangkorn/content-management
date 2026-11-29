import type { Metadata } from "next";

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "Content Management";
const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "support@example.com";

export const metadata: Metadata = {
  title: `User Data Deletion | ${appName}`,
};

export default function DataDeletionPage() {
  return (
    <>
      <h1>User Data Deletion</h1>
      <p className="muted">Last updated: November 30, 2026</p>

      <p>
        You can remove your connected accounts and request complete deletion of
        stored OAuth tokens and associated records from {appName} at any time.
      </p>

      <h2>How to Request Deletion</h2>
      <ol>
        <li>
          Revoke {appName}&apos;s access from the connected platform:
          <ul>
            <li>
              <strong>Google / YouTube:</strong> Google Account &rarr; Security
              &rarr; Third-party apps &amp; services.
            </li>
            <li>
              <strong>TikTok:</strong> TikTok Settings &rarr; Security &amp;
              permissions &rarr; Manage app permissions.
            </li>
            <li>
              <strong>Instagram / Meta:</strong> Facebook or Instagram Settings
              &rarr; Apps and Websites &rarr; Remove {appName}.
            </li>
          </ul>
        </li>
        <li>
          Send a deletion request to{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a> with your
          connected platform and account handle/ID. We will delete all stored
          tokens and metadata within 7 business days and confirm via email.
        </li>
      </ol>
    </>
  );
}
