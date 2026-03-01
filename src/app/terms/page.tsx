import { type Metadata } from "next";

import { LegalPageShell } from "~/components/legal-page-shell";
import { CONTACT_EMAIL } from "~/lib/utils";

export const metadata: Metadata = {
  title: "Terms of Service - First Strokes",
  description:
    "Terms of Service for First Strokes, a letter-learning app for children.",
};

export default function TermsOfServicePage() {
  return (
    <LegalPageShell title="Terms of Service" lastUpdated="March 1, 2026">
      <section>
        <h2>Acceptance of Terms</h2>
        <p>
          By accessing or using First Strokes (&quot;the app&quot;), you agree
          to be bound by these Terms of Service. If you do not agree, please do
          not use the app.
        </p>
      </section>

      <section>
        <h2>Description of Service</h2>
        <p>
          First Strokes is a free letter-learning game designed for young
          children. Parents and guardians create accounts, configure avatars,
          and set up the experience for their children to practice letter
          recognition and typing.
        </p>
      </section>

      <section>
        <h2>User Accounts</h2>
        <p>
          You sign in using your Google account. You are responsible for
          maintaining the security of your account and for all activity that
          occurs under it. You must be at least 18 years old (or the age of
          majority in your jurisdiction) to create an account.
        </p>
      </section>

      <section>
        <h2>User Content</h2>
        <p>
          You may upload avatar images and configure names for use within the
          app. You retain ownership of any content you upload. By uploading
          content, you grant us a limited license to store and display it within
          the app for the purpose of providing the service to you.
        </p>
        <p>
          You are responsible for ensuring that any content you upload does not
          violate the rights of others or any applicable laws.
        </p>
      </section>

      <section>
        <h2>Acceptable Use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use the app for any unlawful purpose</li>
          <li>Upload harmful, offensive, or inappropriate content</li>
          <li>
            Attempt to interfere with the app&apos;s operation or security
          </li>
          <li>Access other users&apos; accounts or data</li>
        </ul>
      </section>

      <section>
        <h2>Availability and Changes</h2>
        <p>
          We strive to keep First Strokes available but do not guarantee
          uninterrupted access. We may modify, suspend, or discontinue the app
          at any time without notice. We may also update these terms, and
          continued use of the app constitutes acceptance of any changes.
        </p>
      </section>

      <section>
        <h2>Disclaimer of Warranties</h2>
        <p>
          The app is provided &quot;as is&quot; and &quot;as available&quot;
          without warranties of any kind, either express or implied. We do not
          warrant that the app will be error-free, secure, or available at all
          times.
        </p>
      </section>

      <section>
        <h2>Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, we shall not be liable for any
          indirect, incidental, special, or consequential damages arising from
          your use of the app. Our total liability for any claim related to the
          app shall not exceed the amount you paid to use it (which is zero, as
          the app is free).
        </p>
      </section>

      <section>
        <h2>Termination</h2>
        <p>
          We may suspend or terminate your access to the app at any time, for
          any reason, without notice. You may stop using the app at any time.
          Upon termination, your right to use the app ceases, but you may
          request deletion of your data as described in our Privacy Policy.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          If you have questions about these Terms of Service, please contact us
          at{" "}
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
