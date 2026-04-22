import { type Metadata } from "next";

import { LegalPageShell } from "~/components/legal-page-shell";
import { CONTACT_EMAIL } from "~/lib/utils";

export const metadata: Metadata = {
  title: "Privacy Policy - First Strokes",
  description:
    "Privacy Policy for First Strokes, a letter-learning app for children.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell title="Privacy Policy" lastUpdated="2026-04-22">
      <section>
        <h2>Introduction</h2>
        <p>
          First Strokes (&quot;we&quot;, &quot;our&quot;, or &quot;the
          app&quot;) is a letter-learning game designed for young children.
          Parents and guardians sign in to configure the experience for their
          children. This Privacy Policy explains what information we collect,
          how we use it, and your rights regarding that information.
        </p>
      </section>

      <section>
        <h2>Information We Collect</h2>
        <p>When you sign in with Google, we receive and store:</p>
        <ul>
          <li>Your name and email address</li>
          <li>Your Google profile picture</li>
        </ul>
        <p>When you use the app, we also store:</p>
        <ul>
          <li>Friend configurations you create (names and images)</li>
          <li>Session data to keep you signed in</li>
        </ul>
      </section>

      <section>
        <h2>How We Use Your Information</h2>
        <p>We use your information solely to:</p>
        <ul>
          <li>Authenticate you and maintain your session</li>
          <li>Save and retrieve your friend configurations</li>
          <li>
            Associate your data with your account so it persists across devices
          </li>
        </ul>
        <p>
          We do not sell, share, or use your personal information for
          advertising, analytics, or any purpose beyond operating the app.
        </p>
      </section>

      <section>
        <h2>Children&apos;s Privacy</h2>
        <p>
          First Strokes is designed for use by parents and guardians on behalf
          of their children. We do not knowingly collect personal information
          directly from children. The Google sign-in is intended for adult users
          only.
        </p>
        <p>
          If you believe a child has provided us with personal information
          without parental consent, please contact us and we will promptly
          delete it.
        </p>
      </section>

      <section>
        <h2>Data Storage and Security</h2>
        <p>
          Your data is stored on secure, industry-standard cloud infrastructure.
          Friend images are stored in Vercel Blob, and account data is stored in
          a managed Postgres database. We use HTTPS for all data transmission.
        </p>
      </section>

      <section>
        <h2>Data Retention and Deletion</h2>
        <p>
          We retain your data for as long as your account is active. You can
          delete your account and all associated data at any time from the
          settings menu inside the app. Deletion is immediate and permanent: it
          removes your account record, friend configurations, and uploaded
          images. If you prefer, you may also request deletion by contacting us.
        </p>
      </section>

      <section>
        <h2>Third-Party Services</h2>
        <p>We use the following third-party services:</p>
        <ul>
          <li>
            <strong>
              <a
                href="https://www.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                Google
              </a>{" "}
              OAuth
            </strong>{" "}
            — for authentication.{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              Google&apos;s privacy policy
            </a>{" "}
            applies to the sign-in process.
          </li>
          <li>
            <strong>
              <a
                href="https://fonts.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                Google Fonts
              </a>
            </strong>{" "}
            — for loading the Fredoka typeface. When the app loads, your browser
            may send standard request data (such as your IP address) to
            Google&apos;s servers. See{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              Google&apos;s privacy policy
            </a>
            .
          </li>
          <li>
            <strong>
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                Vercel
              </a>
            </strong>{" "}
            — for hosting.{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              Privacy policy
            </a>
            .
          </li>
          <li>
            <strong>
              <a
                href="https://neon.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                Neon
              </a>
            </strong>{" "}
            — for the Postgres database (provisioned via the Vercel
            marketplace). Your account and friend data are stored here.{" "}
            <a
              href="https://www.neon.tech/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              Privacy policy
            </a>
            .
          </li>
          <li>
            <strong>
              <a
                href="https://vercel.com/storage/blob"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                Vercel Blob
              </a>
            </strong>{" "}
            — for storing friend images you upload.{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              Privacy policy
            </a>
            .
          </li>
          <li>
            <strong>
              <a
                href="https://sentry.io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                Sentry
              </a>
            </strong>{" "}
            — for error monitoring. When the app encounters an error, technical
            diagnostic data (such as the error message, stack trace, browser
            type, and the URL where the error occurred) is sent to Sentry to
            help us fix bugs. We do not send performance traces, session
            replays, or friend images and other content you upload.{" "}
            <a
              href="https://sentry.io/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              Privacy policy
            </a>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>
          We use essential cookies only, strictly for maintaining your
          authenticated session. We do not use tracking or advertising cookies.
        </p>
      </section>

      <section>
        <h2>Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your data</li>
          <li>
            Withdraw consent by signing out and requesting account deletion
          </li>
        </ul>
      </section>

      <section>
        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any changes will
          be reflected on this page with an updated &quot;Last updated&quot;
          date.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          If you have questions about this Privacy Policy or wish to exercise
          your rights, please contact us at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-primary underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
