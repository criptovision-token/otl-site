import type { Metadata } from "next";
import { Container, LegalNotice } from "@/components/ui/primitives";
import { site } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "How OrionTrustLabs handles contact inquiries, partnership requests, and career applications submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Container className="py-14 md:py-20">
      <p className="eyebrow">Legal · Draft</p>
      <h1 className="h-page mt-4">Privacy Policy</h1>
      <p className="mt-4 font-mono text-[12px] text-muted">Working draft · December 2026</p>
      <div className="mt-6 max-w-[72ch]">
        <LegalNotice />
        <div className="prose-article mt-8">
          <p>
            This policy describes how {site.name} processes personal information
            submitted through this website. It is written with the Swiss Federal Act on Data Protection (FADP) in mind, and
            with the EU and UK General Data Protection Regulation where those regimes apply to a visitor.
          </p>

          <h2>Who is responsible</h2>
          <p>
            The controller is {site.name}. A registered legal name, company number, and postal address are
            not printed here because they have not been confirmed for publication. Until they are, the contact path is the
            form on the contact page. {site.email ? `You can also write to ${site.email}.` : "A public email address will be added to the site configuration when one is verified."}
          </p>

          <h2>What we collect</h2>
          <p>We collect only what you submit, plus the minimum technical data needed to receive the submission.</p>
          <ul>
            <li>
              <strong>Contact inquiries.</strong> Name, work email, company, job title, company website, inquiry category, and
              message.
            </li>
            <li>
              <strong>Partnership inquiries.</strong> Name, work email, organization, role, website, collaboration area,
              relevant experience, and message.
            </li>
            <li>
              <strong>Career expressions of interest.</strong> Name, email, phone number if you provide one, country, area of
              interest, LinkedIn and GitHub URLs if you provide them, years of experience, any additional note, and the CV
              file you upload.
            </li>
          </ul>
          <p>
            We do not ask for account passwords, private keys, or special-category data. Please do not include them. We do
            not operate a user account system on this website.
          </p>
          <p>
            Submission time is stored with each record. We do not write your IP address into the inquiry tables. A short-lived,
            in-memory rate limit may use the network address of a request to slow repeated submissions. That value is not
            kept as a database record. Our hosting provider may still log connection data as part of operating the site.
          </p>

          <h2>Why we process it</h2>
          <p>
            Contact and partnership messages are processed to read and reply to the inquiry, and to keep a record of the
            conversation. The basis is your consent, given by the checkbox on the form, and our legitimate interest in
            responding to people who write to us. Career information, including the CV, is processed to consider an
            expression of interest. That processing is a step you request before any contract of employment exists. There
            are no open vacancies merely because the form is available.
          </p>
          <p>We do not sell personal information. We do not use it for advertising, and we do not make automated decisions that produce legal effects.</p>

          <h2>Uploaded CVs</h2>
          <p>
            CV files are stored in a private storage bucket operated through Supabase. The bucket is not public. The site
            does not generate public links to those files. Access is limited to server-side credentials used by the company
            to review applications. Accepted types are PDF, DOC, and DOCX, with a maximum size of 4 MB. Files that fail
            type or content checks are rejected and not stored.
          </p>

          <h2>Processors</h2>
          <p>
            The website is built to run on Vercel, which hosts the application and may process connection logs. Form records
            and CV files are stored with Supabase. We recommend a European Union region for that project. These providers act on our instructions for the purposes above. A data-processing agreement should be
            in place with each of them before production collection begins. This draft does not claim that those agreements
            have already been executed.
          </p>
          <p>
            If a provider stores data outside the country where you live, we rely on the transfer tools
            required by the FADP or the GDPR, such as contractual clauses, once those arrangements are actually in place.
            Counsel should confirm the transfer basis before this policy is treated as final.
          </p>

          <h2>How long we keep it</h2>
          <p>
            The working retention periods, subject to legal review, are: contact and partnership inquiries for up to 24
            months after the last meaningful exchange, and career applications for up to 12 months, unless you ask us to
            delete them sooner or a legal duty requires a longer period. If a collaboration or employment discussion becomes
            a contract, later retention follows that relationship and is outside this website policy.
          </p>

          <h2>Your rights</h2>
          <p>
            Depending on where you live, you may have the right to access, correct, delete, or receive a copy of your
            information, to object to or restrict certain processing, and to withdraw consent. Withdrawing consent does not
            affect processing that already happened. You may also complain to the Swiss Federal Data Protection and
            Information Commissioner (FDPIC), or to a supervisory authority in the EEA or the UK if their rules apply.
          </p>
          <p>To use these rights, send a request through the contact form and state that it is a privacy request. We may need to confirm that the request comes from you.</p>

          <h2>Security</h2>
          <p>
            Submissions are sent over HTTPS and written from the server, not from the browser, using a credential that is
            not shipped to the client. Database row-level security is enabled and public roles are not granted access to
            the tables. These measures reduce risk. They do not make a guarantee of absolute security.
          </p>

          <h2>Children</h2>
          <p>The site is aimed at professional audiences. It is not directed at children, and we do not knowingly collect their information.</p>

          <h2>Changes</h2>
          <p>
            If this policy changes in a material way, the updated text will be published on this page with a new date.
            Where the law requires fresh consent, we will ask for it.
          </p>
        </div>
      </div>
    </Container>
  );
}
