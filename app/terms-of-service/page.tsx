import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const tocSections = [
  { id: "introduction", label: "Introduction and Acceptance of Terms" },
  { id: "about", label: "About Qorvexa Technologies" },
  { id: "services", label: "Services We Provide" },
  { id: "engagement", label: "Project Proposals and Engagement" },
  { id: "payments", label: "Pricing, Payments, and Additional Costs" },
  { id: "responsibilities", label: "Client Responsibilities" },
  { id: "delivery", label: "Website Development and Delivery" },
  { id: "ai", label: "Artificial Intelligence and Automation Disclaimer" },
  { id: "third-party", label: "Third-Party Services and Integrations" },
  { id: "ip", label: "Intellectual Property Rights" },
  { id: "confidentiality", label: "Confidentiality and Data Protection" },
  { id: "security", label: "Security and Maintenance" },
  { id: "support", label: "Support, Revisions, and Ongoing Services" },
  { id: "acceptable-use", label: "Acceptable Use" },
  { id: "warranties", label: "Warranties and Service Availability" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "indemnification", label: "Indemnification" },
  { id: "termination", label: "Termination and Suspension" },
  { id: "changes", label: "Changes to These Terms" },
  { id: "governing-law", label: "Governing Law and Disputes" },
  { id: "contact", label: "Contact Information" },
];

export const metadata = {
  title: "Terms of Service | Qorvexa Technologies",
  description: "Terms of Service for Qorvexa Technologies",
};

export default function TermsOfServicePage() {
  return (
    <div id="top" className="min-h-screen bg-[#f2fcf7] text-[#071b49]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-black/5 bg-white shadow-[0_12px_40px_rgba(15,29,53,0.08)]">
          <header className="border-b border-[#071b49]/10 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
            <div className="mb-5 inline-flex items-center rounded-full border border-[#0ce8b6]/40 bg-[#0ce8b6]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#071b49]">
              Legal
            </div>
            <h1 className="text-4xl font-black tracking-[-0.06em] text-[#071b49] sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#071b49]/70 sm:text-lg">
              These Terms explain the relationship between Qorvexa Technologies and our clients,
              website visitors, and service users. By engaging with our company or visiting our digital
              services, you agree to the terms described below.
            </p>

            <div className="mt-6 flex flex-col gap-2 text-sm text-[#071b49]/70 sm:flex-row sm:flex-wrap">
              <span className="rounded-full border border-black/5 bg-[#f2fcf7] px-3 py-1.5">
                Effective Date: October 10, 2026
              </span>
              <span className="rounded-full border border-black/5 bg-[#f2fcf7] px-3 py-1.5">
                Last Updated: October 10, 2026
              </span>
            </div>
          </header>

          <div className="grid gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-12 lg:py-10">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-black/5 bg-[#f2fcf7] p-5">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#071b49]/60">
                  Table of Contents
                </p>
                <nav aria-label="Terms table of contents" className="space-y-2">
                  {tocSections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-[#071b49]/75 transition-colors duration-200 hover:bg-[#0ce8b6]/10 hover:text-[#071b49]"
                    >
                      {section.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            <article className="prose prose-neutral max-w-none text-[15px] leading-8 text-[#071b49] prose-headings:scroll-mt-24">
              <section id="introduction" className="scroll-mt-24 pb-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">1. Introduction and Acceptance of Terms</h2>
                <p>
                  Welcome to Qorvexa Technologies. These Terms of Service (“Terms”) govern your access to and
                  use of our website, digital services, software solutions, and related offerings. By visiting our
                  website, contacting us, requesting a proposal, or engaging our services, you agree to these Terms
                  where applicable.
                </p>
                <p>
                  Qorvexa Technologies is a technology solutions company founded by <strong>Danish Naeem</strong>,
                  focused on helping businesses improve their digital presence, streamline operations, and grow
                  through modern technology.
                </p>
                <p>
                  Throughout these Terms, “Qorvexa Technologies,” “Qorvexa,” “we,” “us,” and “our” refer to the
                  business providing the services. “Client,” “you,” and “your” refer to any individual or business
                  engaging with us.
                </p>
              </section>

              <section id="about" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">2. About Qorvexa Technologies</h2>
                <p>
                  Qorvexa Technologies provides digital and technology services, including but not limited to:
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-6">
                  <li>Website design and development.</li>
                  <li>Web applications and custom software development.</li>
                  <li>AI-powered applications, AI agents, and chatbots.</li>
                  <li>Business process automation and workflow integrations.</li>
                  <li>Customer support and lead management systems.</li>
                  <li>API integrations and third-party software connections.</li>
                  <li>Business dashboards, portals, and management systems.</li>
                  <li>Website maintenance, technical support, and optimization.</li>
                  <li>Search engine optimization (SEO) and digital solutions.</li>
                  <li>Technology consulting and ongoing system improvements.</li>
                </ul>
                <p className="mt-4">
                  The exact services, deliverables, timelines, and fees for each project will be defined in an
                  approved proposal, quotation, statement of work, or separate written agreement.
                </p>
                <p>
                  We reserve the right to decline projects that are unlawful, unethical, technically infeasible, or
                  inconsistent with our business policies.
                </p>
              </section>

              <section id="services" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">3. Services We Provide</h2>
                <p>
                  Before work begins, we will communicate the proposed scope, estimated timeline, pricing,
                  deliverables, and payment schedule.
                </p>
                <p>
                  A project will generally begin once the client has approved the proposal in writing, completed any
                  required initial payment, and provided the information and access needed to proceed.
                </p>
                <p>
                  Any additional features, integrations, revisions, or requirements outside the agreed scope may require
                  additional fees and an adjusted delivery timeline. Such changes will be communicated to the client for
                  approval before additional work begins.
                </p>
                <p>
                  Website examples, prototypes, demonstrations, and preliminary concepts are provided for evaluation and
                  do not constitute a guarantee of final functionality or delivery.
                </p>
              </section>

              <section id="engagement" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">4. Project Proposals and Engagement</h2>
                <p>
                  All project fees, recurring charges, payment milestones, and billing arrangements will be communicated
                  to the client before the relevant work begins.
                </p>
                <p>
                  Depending on the project, payment terms may include:
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-6">
                  <li>An initial deposit before development starts.</li>
                  <li>Milestone-based payments during development.</li>
                  <li>A final payment before production deployment, handover, or transfer of agreed deliverables.</li>
                  <li>Monthly fees for maintenance, hosting management, automation services, or ongoing technical support.</li>
                </ul>
                <p className="mt-4">
                  Unless otherwise agreed in writing, invoices are payable according to the due dates stated on the invoice
                  or approved proposal.
                </p>
                <p>
                  Third-party costs, including hosting, cloud infrastructure, domain registration, API usage, AI model
                  usage, messaging services, subscriptions, and payment processing fees, may be charged separately.
                </p>
                <p>
                  If an invoice becomes overdue, we may provide written notice and, where legally permitted, suspend
                  affected services until the outstanding amount is paid. We will make reasonable efforts to communicate
                  any potential service interruption.
                </p>
                <p>
                  Refunds, cancellations, and payments for partially completed work will be handled according to the
                  applicable project agreement and mandatory consumer protection laws.
                </p>
              </section>

              <section id="payments" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">5. Pricing, Payments, and Additional Costs</h2>
                <p>
                  To help ensure successful project delivery, clients agree to:
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-6">
                  <li>Provide accurate project requirements and business information.</li>
                  <li>Supply content, branding assets, credentials, approvals, and other required materials in a timely manner.</li>
                  <li>Ensure they have the legal rights to all materials provided to us.</li>
                  <li>Review deliverables and provide feedback within reasonable agreed timeframes.</li>
                  <li>Maintain appropriate access controls and secure their accounts and credentials.</li>
                  <li>Obtain any permissions or consents required for the use of their data, customer information, and communications.</li>
                  <li>Use the delivered systems in accordance with applicable laws and third-party platform policies.</li>
                  <li>Pay invoices according to the agreed payment terms.</li>
                </ul>
                <p className="mt-4">
                  Delays caused by missing materials, late approvals, unavailable third-party services, or other
                  circumstances outside our reasonable control may affect delivery timelines.
                </p>
              </section>

              <section id="responsibilities" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">6. Client Responsibilities</h2>
                <p>
                  We will make reasonable professional efforts to develop and deliver websites and software according to
                  the approved scope.
                </p>
                <p>
                  Delivery dates are estimates unless expressly agreed in writing as binding deadlines. Timelines may
                  change because of scope changes, client delays, technical challenges, or third-party dependencies.
                </p>
                <p>
                  Unless otherwise specified in the proposal, the client is responsible for reviewing the delivered work
                  and confirming that it meets the agreed requirements.
                </p>
                <p>
                  Production deployment, source-code transfer, administrative access, and final handover may be
                  conditional on completion of the applicable payment obligations.
                </p>
              </section>

              <section id="delivery" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">7. Website Development and Delivery</h2>
                <p>
                  Our AI and automation services may use third-party models, APIs, platforms, and automated decision-making
                  technologies.
                </p>
                <p>Clients acknowledge that:</p>
                <ul className="mt-4 list-disc space-y-2 pl-6">
                  <li>AI-generated content and responses may be inaccurate, incomplete, outdated, or unsuitable for a particular situation.</li>
                  <li>Automated systems may occasionally fail, produce unexpected results, or require human intervention.</li>
                  <li>Third-party AI providers may change their pricing, availability, capabilities, or terms.</li>
                  <li>AI systems should be tested and monitored appropriately before being used in important business processes.</li>
                  <li>AI outputs should not be treated as a substitute for qualified professional advice in legal, medical, financial, safety-critical, or other regulated matters.</li>
                </ul>
                <p className="mt-4">
                  Unless specifically agreed in writing, Qorvexa Technologies does not guarantee that an AI system will be
                  error-free, continuously available, or produce a particular commercial outcome.
                </p>
                <p>
                  Clients remain responsible for appropriate human oversight, final business decisions, and ensuring their
                  use of AI complies with applicable laws.
                </p>
              </section>

              <section id="ai" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">8. Artificial Intelligence and Automation Disclaimer</h2>
                <p>
                  Our services may depend on third-party providers, including hosting companies, cloud platforms, payment
                  processors, messaging services, AI providers, domain registrars, and external APIs.
                </p>
                <p>
                  These providers operate under their own terms, policies, pricing, and service commitments.
                </p>
                <p>
                  We are not responsible for outages, policy changes, account restrictions, price increases, or failures
                  caused by third-party providers beyond our reasonable control. We will make reasonable efforts to assist
                  clients in diagnosing and addressing relevant issues when included in the agreed scope.
                </p>
                <p>
                  Third-party subscriptions and usage fees remain the client’s responsibility unless expressly included in a
                  written proposal.
                </p>
              </section>

              <section id="third-party" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">9. Third-Party Services and Integrations</h2>
                <h3 className="mb-3 text-xl font-semibold text-[#071b49]">9.1 Qorvexa Technologies’ Property</h3>
                <p>
                  Our website content, branding, logos, original marketing materials, internal tools, reusable frameworks,
                  templates, methodologies, and pre-existing software remain the property of Qorvexa Technologies or their
                  respective owners, unless otherwise agreed in writing.
                </p>
                <p>
                  You may not reproduce, redistribute, or commercially exploit our proprietary materials without appropriate
                  authorization.
                </p>

                <h3 className="mb-3 mt-6 text-xl font-semibold text-[#071b49]">9.2 Client Materials</h3>
                <p>
                  Clients retain ownership of the content, trademarks, business information, and other materials they provide
                  to us.
                </p>
                <p>
                  Clients grant us permission to use those materials only as reasonably necessary to perform the agreed
                  services.
                </p>

                <h3 className="mb-3 mt-6 text-xl font-semibold text-[#071b49]">9.3 Project Deliverables</h3>
                <p>
                  Ownership and licensing rights for custom websites, applications, code, designs, workflows, and other
                  deliverables will be determined by the applicable written agreement.
                </p>
                <p>
                  Where the agreement provides for ownership transfer, that transfer will take effect after the relevant fees
                  have been paid in full, subject to third-party licences, open-source licences, and any expressly excluded
                  components.
                </p>
                <p>
                  Unless expressly transferred in writing, our pre-existing tools, reusable components, general know-how, and
                  proprietary frameworks remain ours.
                </p>
              </section>

              <section id="ip" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">10. Intellectual Property Rights</h2>
                <p>
                  We recognize that clients may share confidential business information, technical details, customer
                  information, and other sensitive materials during an engagement.
                </p>
                <p>
                  We will take reasonable steps to protect confidential information and use it only for legitimate purposes
                  connected with providing our services, administering the business relationship, meeting legal obligations,
                  or as otherwise authorized.
                </p>
                <p>
                  We may share information with relevant service providers or authorized personnel where reasonably necessary
                  to deliver the services, subject to appropriate safeguards.
                </p>
                <p>
                  Clients must ensure they have the necessary rights and lawful basis to provide any personal data to us.
                </p>
                <p>
                  Where applicable, personal data will be handled in accordance with our Privacy Policy and relevant data
                  protection laws.
                </p>
              </section>

              <section id="confidentiality" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">11. Confidentiality and Data Protection</h2>
                <p>
                  We take reasonable technical and organizational measures appropriate to the agreed services to help
                  protect the systems we develop or manage.
                </p>
                <p>
                  However, no website, software application, network, or online service can be guaranteed to be completely
                  secure.
                </p>
                <p>
                  Unless expressly included in a written agreement, our services do not constitute continuous security
                  monitoring, a formal security audit, guaranteed incident response, or a guarantee against cyberattacks.
                </p>
                <p>
                  Maintenance, updates, backups, monitoring, and incident response will be provided only to the extent
                  included in the applicable service plan or agreement.
                </p>
                <p>
                  Clients remain responsible for safeguarding their accounts, approving access, and maintaining any systems
                  outside our agreed responsibilities.
                </p>
              </section>

              <section id="security" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">12. Security and Maintenance</h2>
                <p>
                  The support period, number of revisions, response expectations, maintenance coverage, and ongoing service
                  commitments will be specified in the relevant proposal or service agreement.
                </p>
                <p>
                  Minor corrections to work that does not conform to the agreed specifications may be addressed within the
                  agreed support period.
                </p>
                <p>
                  New features, redesigns, additional integrations, changes in requirements, or issues caused by
                  unauthorized modifications or third-party changes may be billed separately.
                </p>
                <p>
                  A maintenance subscription does not automatically include unlimited development, unlimited revisions, or
                  unlimited third-party usage.
                </p>
              </section>

              <section id="support" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">13. Support, Revisions, and Ongoing Services</h2>
                <p>
                  Clients and website visitors must not use our website or services to:
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-6">
                  <li>Violate applicable laws or regulations.</li>
                  <li>Distribute malware, malicious code, or unauthorized harmful content.</li>
                  <li>Infringe intellectual property, privacy, or other legal rights.</li>
                  <li>Conduct fraud, phishing, impersonation, or unauthorized access.</li>
                  <li>Interfere with the security, availability, or integrity of systems.</li>
                  <li>Use AI or automation tools for unlawful discrimination, deceptive practices, or other prohibited activities.</li>
                  <li>Violate applicable messaging, advertising, or third-party platform policies.</li>
                </ul>
                <p className="mt-4">
                  We may suspend or decline services where reasonably necessary to address unlawful activity, security risks,
                  or material breaches of these Terms, subject to applicable law and any relevant contractual obligations.
                </p>
              </section>

              <section id="acceptable-use" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">14. Acceptable Use</h2>
                <p>
                  We will use reasonable professional care in providing the services described in an approved proposal.
                </p>
                <p>
                  Unless expressly agreed in writing, we do not guarantee uninterrupted availability, a specific search
                  engine ranking, a particular number of leads or sales, a specific financial return, or compatibility with
                  every external system.
                </p>
                <p>
                  Websites and applications may require updates as browsers, operating systems, security standards, APIs,
                  and third-party services change.
                </p>
                <p>
                  Nothing in these Terms excludes any warranty or consumer right that cannot lawfully be excluded.
                </p>
              </section>

              <section id="warranties" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">15. Warranties and Service Availability</h2>
                <p>
                  To the maximum extent permitted by applicable law, Qorvexa Technologies will not be liable for indirect
                  or consequential losses, loss of anticipated profits, loss of business opportunities, or loss of data
                  arising from the use of our services, where such exclusions are legally permitted.
                </p>
                <p>
                  We are not responsible for losses arising from client-provided inaccurate information, unauthorized
                  changes made by others, misuse of delivered systems, or third-party failures beyond our reasonable
                  control.
                </p>
                <p>
                  Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by
                  law, including liability for fraud, fraudulent misrepresentation, or other liabilities that cannot legally
                  be limited.
                </p>
                <p>
                  Any additional liability limits applicable to a particular engagement must be expressly agreed in the
                  relevant written agreement.
                </p>
              </section>

              <section id="liability" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">16. Limitation of Liability</h2>
                <p>
                  To the extent permitted by applicable law, clients are responsible for claims and losses arising from
                  materials they provide without the necessary rights, unlawful use of delivered systems, or their material
                  breach of these Terms.
                </p>
                <p>
                  This provision does not apply to the extent a claim results from our own unlawful conduct, negligence,
                  breach of contract, or other circumstances for which responsibility cannot legally be excluded.
                </p>
              </section>

              <section id="indemnification" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">17. Indemnification</h2>
                <p>
                  Either party may terminate an ongoing engagement in accordance with the cancellation provisions in the
                  applicable written agreement.
                </p>
                <p>
                  Where no specific procedure has been agreed, either party may request termination by providing written
                  notice and a reasonable opportunity to discuss outstanding obligations.
                </p>
                <p>
                  Upon termination, the client remains responsible for fees for work performed, approved expenses, and
                  other non-cancellable commitments incurred under the agreement, subject to applicable law.
                </p>
                <p>
                  Following termination, access to hosted systems, subscriptions, and ongoing support may be discontinued in
                  accordance with the relevant agreement. Paid-for deliverables will be handled according to the applicable
                  ownership, payment, and handover provisions.
                </p>
                <p>
                  We may suspend or terminate services where required by law or where a material breach, security threat,
                  or non-payment remains unresolved after any notice or cure period required by law or contract.
                </p>
              </section>

              <section id="termination" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">18. Termination and Suspension</h2>
                <p>
                  We may update these Terms from time to time to reflect changes in our services, business practices, or
                  legal requirements.
                </p>
                <p>
                  The revised version will be published on our website with an updated “Last Updated” date.
                </p>
                <p>
                  Changes will apply prospectively where required by law. Material changes to an existing client engagement
                  will not override the terms of a separate signed agreement unless the parties agree otherwise or applicable
                  law permits it.
                </p>
                <p>
                  We encourage visitors and clients to review this page periodically.
                </p>
              </section>

              <section id="changes" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">19. Changes to These Terms</h2>
                <p>
                  The governing law and jurisdiction for a particular engagement should be specified in the applicable
                  written agreement.
                </p>
                <p>
                  Where no separate governing-law provision applies, any dispute will be handled under the laws and
                  jurisdiction determined by the applicable legal rules.
                </p>
                <p>
                  We encourage clients to contact us first so that any concern or dispute can be discussed in good faith
                  and, where possible, resolved amicably.
                </p>
                <p>
                  Nothing in this section removes any mandatory rights or legal protections available to consumers under
                  applicable law.
                </p>
              </section>

              <section id="governing-law" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">20. Governing Law and Disputes</h2>
                <p>
                  For questions about these Terms, our services, or a project engagement, please contact Qorvexa
                  Technologies through our official website:
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-6">
                  <li>
                    Website: <a href="https://www.qorvexatechnologie.tech/" className="text-[#071b49] underline underline-offset-4 hover:text-[#0ce8b6]">https://www.qorvexatechnologie.tech/</a>
                  </li>
                  <li>Founder: Danish Naeem</li>
                  <li>Business email: [Insert your official business email]</li>
                  <li>Business address: [Insert your official business address, if applicable]</li>
                </ul>
              </section>

              <section id="contact" className="scroll-mt-24 border-t border-black/5 py-8">
                <h2 className="mb-4 text-2xl font-bold text-[#071b49]">21. Contact Information</h2>
                <p>
                  These Terms of Service are intended to explain our general service policies and establish a clear
                  starting point for client relationships. They are not a substitute for legal advice. We recommend
                  having a qualified lawyer review them before publication, particularly because Qorvexa Technologies
                  serves international clients and may provide services involving personal data, AI systems, recurring
                  payments, and software licensing.
                </p>
              </section>

              <div className="mt-10 flex items-center justify-between border-t border-black/5 pt-6 text-sm text-[#071b49]/70">
                <span>Qorvexa Technologies</span>
                <a href="#top" className="inline-flex items-center gap-2 font-semibold text-[#071b49] transition-colors hover:text-[#0ce8b6]">
                  Back to top
                  <span aria-hidden="true">↑</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
