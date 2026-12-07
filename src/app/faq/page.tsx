import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about membership, projects, intellectual property, and Industry Advisory Board participation in the BRAIN Center.",
  alternates: { canonical: "/faq" },
};

const linkClass =
  "font-medium text-teal-ink underline underline-offset-2 hover:text-teal-ink-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2";

const listClass = "list-disc space-y-2 pl-5 marker:text-teal-ink";

type Faq = { question: string; body: ReactNode };
type FaqGroup = { title: string; faqs: Faq[] };

/* ─── Data ─────────────────────────────────────────────────── */

const GROUPS: FaqGroup[] = [
  {
    title: "The Center",
    faqs: [
      {
        question: "What is an IUCRC?",
        body: (
          <p>
            An Industry-University Cooperative Research Center (IUCRC) is
            a center funded by the U.S. National Science Foundation (NSF) that
            supports industry-relevant, pre-competitive research through
            long-term partnerships between universities, industry, and
            government agencies. IUCRCs pool member resources to support
            collaborative research, train the next generation of talent, and
            accelerate technology transfer.
          </p>
        ),
      },
      {
        question: "How are research projects selected?",
        body: (
          <>
            <p>
              Faculty and investigators propose projects that align with the
              Center&apos;s mission. These proposals are presented to the
              Industry Advisory Board, which provides feedback, ranks projects,
              and votes on which projects to fund with Center resources.
            </p>
            <p>
              Projects are evaluated on scientific merit, relevance to member
              needs, feasibility, and potential impact. Highly ranked projects
              are prioritized for funding, while other promising ideas may be
              refined and resubmitted in future cycles.
            </p>
          </>
        ),
      },
      {
        question: "How does Intellectual Property work within the Center?",
        body: (
          <>
            <p>
              Universities retain the right to publish results in scientific
              and engineering venues after allowing sufficient time for
              invention disclosure and IP protection. Inventions arising from
              Center projects are disclosed through each university&apos;s
              technology transfer office.
            </p>
            <p>
              BRAIN Center member companies may be eligible for nonexclusive,
              royalty-free licenses or, in some cases, to negotiate
              royalty-bearing exclusive licenses according to the Center&apos;s
              IP policies and the relevant university office of technology
              transfer.
            </p>
            <p>
              <Link href="/about/intellectual-property" className={linkClass}>
                View the full IP process
              </Link>
            </p>
          </>
        ),
      },
    ],
  },
  {
    title: "Membership",
    faqs: [
      {
        question: "What are the different membership levels and associated costs?",
        body: (
          <>
            <p>
              Industry members typically join as full members at a standard
              annual fee (for example, around $50,000 per year). Foundation and
              non-profit memberships may be available at a reduced rate. Exact
              levels and current rates are set by the Center and may change over
              time.
            </p>
            <p>
              For the most up-to-date membership options and pricing, please
              contact the Center directly using the{" "}
              <a href="#contact" className={linkClass}>
                contact information at the bottom of this page
              </a>
              .
            </p>
          </>
        ),
      },
      {
        question: "How long should I plan on being a member of the Center?",
        body: (
          <>
            <p>
              Membership is renewed annually, but the Center is designed as a
              long-term partnership. Many projects span multiple years, and
              companies often remain members to follow their research
              portfolio, recruit students, and continue shaping the research
              roadmap.
            </p>
            <p>
              If your organization plans to terminate membership, advance
              notice is requested so that existing commitments and projects can
              be managed responsibly.
            </p>
          </>
        ),
      },
      {
        question: "Who are the current BRAIN Center members?",
        body: (
          <>
            <p>
              The Center includes university sites and a diverse set of
              industry partners from medical device companies, technology
              firms, hospitals, and other organizations interested in
              neurotechnology.
            </p>
            <p>
              A current list of member organizations is maintained on our
              Industry Members page.{" "}
              <Link href="/organization/industry-members" className={linkClass}>
                View current BRAIN Center members
              </Link>
            </p>
          </>
        ),
      },
      {
        question: "What are the membership benefits of the BRAIN Center?",
        body: (
          <ul className={listClass}>
            <li>
              Voting rights to help select and steer pre-competitive research
              projects.
            </li>
            <li>
              Access to research results, data, and prototypes generated by
              Center projects.
            </li>
            <li>
              Opportunities to work closely with faculty, students, and other
              member organizations.
            </li>
            <li>
              Early visibility into emerging neurotechnology standards and
              regulatory science.
            </li>
            <li>
              Talent pipeline and recruiting opportunities for highly skilled
              students and trainees.
            </li>
          </ul>
        ),
      },
      {
        question: "When is the best time to sign up for membership?",
        body: (
          <p>
            New members can typically join at any time during the year.
            However, it is helpful to join in advance of Industry Advisory Board
            (IAB) meetings so that your organization can participate in project
            reviews, voting, and planning for the next funding cycle.
          </p>
        ),
      },
      {
        question: "How do I become a member?",
        body: (
          <p>
            To explore membership, please contact the Center leadership team.
            They can discuss membership levels, benefits, and the process for
            joining the Industry Advisory Board (IAB). Their{" "}
            <a href="#contact" className={linkClass}>
              contact details are at the bottom of this page
            </a>
            .
          </p>
        ),
      },
    ],
  },
  {
    title: "Industry Advisory Board",
    faqs: [
      {
        question: "When is the next Industry Advisory Board (IAB) meeting?",
        body: (
          <>
            <p>
              The BRAIN Center holds IAB meetings annually, with additional
              virtual check-ins as needed. Dates and locations vary by year.
            </p>
            <p>
              For current IAB meeting information, please contact the Program
              Manager or refer to Center communications sent to member
              organizations.
            </p>
          </>
        ),
      },
      {
        question:
          "What are my responsibilities as an Industry Advisory Board (IAB) member?",
        body: (
          <ul className={listClass}>
            <li>
              Participate in IAB meetings and provide feedback on project
              proposals and Center activities.
            </li>
            <li>
              Help identify industry needs, use cases, and standards-related
              challenges that can guide future research.
            </li>
            <li>
              Review project progress and outcomes, and provide input on
              continuation or redirection.
            </li>
            <li>
              Support technology transition, collaborations, and, when
              relevant, licensing or commercialization efforts.
            </li>
          </ul>
        ),
      },
    ],
  },
];

const CONTACTS = [
  {
    label: "Center Director",
    detail: "University of Houston",
    email: "jlcontreras-vidal@uh.edu",
  },
  {
    label: "Program Management",
    detail: "Membership inquiries",
    email: "brain@uh.edu",
  },
];

/* ─── Components ───────────────────────────────────────────── */

function FaqItem({ question, body }: Faq) {
  return (
    <details className="group border-b border-slate-200">
      <summary className="-mx-2 flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-md px-2 py-3 text-[1.0625rem] font-semibold leading-snug text-ink hover:text-teal-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
        <span>{question}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 shrink-0 text-ink-muted motion-safe:transition-transform motion-safe:duration-150 group-open:rotate-180"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="max-w-[65ch] space-y-3 pb-5 text-[0.9375rem] leading-[1.55] text-ink-muted">
        {body}
      </div>
    </details>
  );
}

/* ─── Page ──────────────────────────────────────────────────── */

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="FAQ"
        description="Answers about membership, intellectual property, and the Industry Advisory Board."
      />
      <section className="shell py-12 md:py-16">
        <div className="max-w-[65ch] space-y-12">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="mb-4 text-2xl font-semibold leading-tight text-ink">
                {group.title}
              </h2>
              <div className="border-t border-slate-200">
                {group.faqs.map((faq) => (
                  <FaqItem key={faq.question} {...faq} />
                ))}
              </div>
            </div>
          ))}

          <div
            id="contact"
            className="scroll-mt-6 rounded-xl border border-slate-200 bg-surface-tint p-6"
          >
            <h2 className="text-2xl font-semibold leading-tight text-ink">
              Still have a question?
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-[1.55] text-ink-muted">
              Contact the Center leadership team to discuss membership levels,
              benefits, and the process for joining the Industry Advisory Board.
            </p>
            <dl className="mt-4 space-y-3 text-[0.9375rem] leading-[1.55]">
              {CONTACTS.map(({ label, detail, email }) => (
                <div key={email}>
                  <dt className="font-semibold text-ink">
                    {label}{" "}
                    <span className="font-normal text-ink-muted">
                      ({detail})
                    </span>
                  </dt>
                  <dd>
                    <a href={`mailto:${email}`} className={linkClass}>
                      {email}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
