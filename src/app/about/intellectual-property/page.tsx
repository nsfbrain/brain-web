import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageHeader from "@/app/components/PageHeader";
import {
  ExternalLinkIcon,
  ExternalLinkNote,
} from "@/app/components/ExternalLinkIcon";

export const metadata: Metadata = {
  title: "Intellectual Property",
  description:
    "Overview of the intellectual property and invention disclosure process for BRAIN Center investigators and member companies.",
  alternates: { canonical: "/about/intellectual-property" },
};

const linkClass =
  "font-medium text-teal-ink underline underline-offset-2 hover:text-teal-ink-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2";

type Step = { title: string; content: ReactNode };
type Row = { label: string; content: ReactNode };

/* ─── Data ─────────────────────────────────────────────────── */

const DISCLOSURE_ROWS: Row[] = [
  {
    label: "ASU inventors",
    content: (
      <a
        href="https://www.skysonginnovations.com"
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        Skysong Innovations
        <ExternalLinkIcon className="ml-1 inline h-3.5 w-3.5" />
        <ExternalLinkNote />
      </a>
    ),
  },
  {
    label: "UH inventors",
    content: (
      <a
        href="https://www.uh.edu/innovation/licensing/index.php"
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        UH Licensing
        <ExternalLinkIcon className="ml-1 inline h-3.5 w-3.5" />
        <ExternalLinkNote />
      </a>
    ),
  },
];

const NOTIFY_ROWS: Row[] = [
  {
    label: "ASU",
    content: (
      <p>
        <a href="mailto:marco.santello@asu.edu" className={linkClass}>
          marco.santello@asu.edu
        </a>
        , CC&nbsp;
        <a href="mailto:ip@skysonginnovations.com" className={linkClass}>
          ip@skysonginnovations.com
        </a>
      </p>
    ),
  },
  {
    label: "UH",
    content: (
      <p>
        <a href="mailto:jlcontr2@central.uh.edu" className={linkClass}>
          jlcontr2@central.uh.edu
        </a>
      </p>
    ),
  },
];

const LICENSE_ROWS: Row[] = [
  {
    label: "Nonexclusive",
    content: (
      <p>
        BRAIN Center company members have the ability to receive a
        nonexclusive royalty-free license.
      </p>
    ),
  },
  {
    label: "Exclusive",
    content: (
      <p>
        If only one member seeks a license, that member may negotiate a
        royalty-bearing exclusive license.
      </p>
    ),
  },
];

const STEPS: Step[] = [
  {
    title: "Submit an invention disclosure form",
    content: (
      <>
        <p>
          Complete and submit an invention disclosure form, making sure to
          reference the BRAIN Center in the funding section of the form.
        </p>
        <DetailList rows={DISCLOSURE_ROWS} />
      </>
    ),
  },
  {
    title: "Notify the BRAIN Center",
    content: (
      <>
        <p>
          Email the contact for your university, stating that you are
          submitting an invention as part of the BRAIN Center.
        </p>
        <DetailList rows={NOTIFY_ROWS} />
      </>
    ),
  },
  {
    title: "Technology transfer office and IAB notification",
    content: (
      <>
        <p>
          The Office of Technology Transfer and Innovation will notify Craig
          Mermel and CC&nbsp;Industry Advisory Board (IAB) co-chair Krishna Ika.
        </p>
        <p>
          Craig will email notification to the IAB members (CC&nbsp;
          <a href="mailto:oipm@central.uh.edu" className={linkClass}>
            oipm@central.uh.edu
          </a>
          ) about the new disclosure to ask if they are interested in a license
          to the IP.
        </p>
        <p>
          IAB member companies have{" "}
          <span className="font-semibold text-ink">60 days</span> to
          express their interest to Skysong Innovations or the University of
          Houston Office of Technology Transfer and Innovation.
        </p>
      </>
    ),
  },
];

/* ─── Components ───────────────────────────────────────────── */

function DetailList({ rows }: { rows: Row[] }) {
  return (
    <dl className="divide-y divide-slate-200 border-y border-slate-200">
      {rows.map(({ label, content }) => (
        <div
          key={label}
          className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4"
        >
          <dt className="font-semibold text-ink">{label}</dt>
          <dd>{content}</dd>
        </div>
      ))}
    </dl>
  );
}

function StepList({ steps }: { steps: Step[] }) {
  return (
    // role="list" keeps list semantics in Safari VoiceOver, which drops them when list styling is removed.
    <ol role="list" className="space-y-8">
      {steps.map((step, i) => (
        <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-4">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-sm font-semibold tabular-nums text-white"
          >
            {i + 1}
          </span>
          <h3 className="text-[1.0625rem] font-semibold leading-8 text-ink">
            <span className="sr-only">Step {i + 1}: </span>
            {step.title}
          </h3>
          {/* Full width on phones, aligned under the title from sm up. */}
          <div className="col-span-2 mt-2 space-y-4 text-[0.9375rem] leading-[1.55] text-ink-muted sm:col-span-1 sm:col-start-2">
            {step.content}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ─── Page ──────────────────────────────────────────────────── */

export default function IntellectualPropertyPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Intellectual Property"
        description="How to disclose and license inventions made through the BRAIN Center."
      />
      <section className="shell py-12 md:py-16">
        <div className="max-w-[65ch] space-y-12">
          <div>
            <h2 className="sr-only">Invention disclosure steps</h2>
            <StepList steps={STEPS} />
          </div>
          <div>
            <h2 className="text-2xl font-semibold leading-tight text-ink">
              Licensing options for BRAIN Center member companies
            </h2>
            <div className="mt-4 space-y-4 text-[0.9375rem] leading-[1.55] text-ink-muted">
              <DetailList rows={LICENSE_ROWS} />
              <p>
                Negotiations take place directly between Skysong Innovations or
                the University of Houston Office of Technology Transfer and
                Innovation and BRAIN Center industry member companies.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
