import Link from "next/link";

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "Content Management";

export default function HomePage() {
  return (
    <>
      <h1>{appName}</h1>
      <p className="muted">
        Unified workspace for publishing content and reviewing channel analytics
        across YouTube, TikTok, and Instagram, with optional MCP server access
        for AI agents.
      </p>

      <div className="card">
        <h2>Supported Platforms</h2>
        <ul>
          <li>
            <strong>YouTube:</strong> Google OAuth, YouTube Data API v3, and
            YouTube Analytics API.
          </li>
          <li>
            <strong>TikTok:</strong> TikTok Developer Login Kit and Content
            Posting API.
          </li>
          <li>
            <strong>Instagram:</strong> Meta / Facebook Developer Instagram
            Graph API.
          </li>
        </ul>
      </div>

      <div className="card">
        <h2>App Verification &amp; Legal</h2>
        <ul>
          <li>
            <Link href="/terms">Terms of Service</Link>
          </li>
          <li>
            <Link href="/privacy">Privacy Policy</Link>
          </li>
          <li>
            <Link href="/data-deletion">User Data Deletion</Link>
          </li>
        </ul>
      </div>
    </>
  );
}
