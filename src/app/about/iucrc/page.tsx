import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import IucrcPartnershipDiagram from "@/app/components/IucrcPartnershipDiagram";
import {
  ExternalLinkIcon,
  ExternalLinkNote,
} from "@/app/components/ExternalLinkIcon";

export const metadata: Metadata = {
  title: "NSF IUCRC",
  description:
    "Learn about the U.S. National Science Foundation Industry-University Cooperative Research Centers (IUCRC) Program.",
  alternates: { canonical: "/about/iucrc" },
};

function CheckIcon() {
  return (
    <svg className="h-6 w-6 text-teal-ink shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function IucrcPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="About"
        title="NSF IUCRC"
        description="The BRAIN Center is one of the centers funded through the U.S. National Science Foundation (NSF) Industry-University Cooperative Research Centers (IUCRC) program, which brings together universities, industry, and government for long-term research."
      />

      <section className="shell space-y-12 py-12 md:py-16">
        <div>
          <h2 className="text-2xl font-semibold leading-tight text-ink mb-6">
            Mission
          </h2>
          <p className="max-w-[65ch] text-lg leading-relaxed text-slate-700">
            The IUCRC program catalyzes high-impact, pre-competitive research
            by forming sustained partnerships among industry innovators,
            academic investigators, and government stakeholders.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold leading-tight text-ink mb-6">
            Program objectives
          </h2>
          <ul role="list" className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            <li className="flex gap-4">
              <CheckIcon />
              <div>
                <strong className="block text-navy font-semibold mb-1">Use-inspired research</strong>
                <p className="text-slate-700 leading-relaxed">Support research aligned with industry needs to solve real-world problems.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <CheckIcon />
              <div>
                <strong className="block text-navy font-semibold mb-1">Shared investment</strong>
                <p className="text-slate-700 leading-relaxed">Enable investment in fundamental science that is difficult for a single organization to support alone.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <CheckIcon />
              <div>
                <strong className="block text-navy font-semibold mb-1">Technology transfer</strong>
                <p className="text-slate-700 leading-relaxed">Foster technology transfer and accelerate the commercialization of new ideas.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <CheckIcon />
              <div>
                <strong className="block text-navy font-semibold mb-1">Workforce development</strong>
                <p className="text-slate-700 leading-relaxed">Develop a diverse, highly trained workforce with experience in industry-relevant research.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200">
        <div className="shell py-12 md:py-16">
          <h2 className="text-2xl font-semibold leading-tight text-ink mb-6">
            Program structure
          </h2>
          <div className="max-w-[65ch] text-slate-700 leading-relaxed">
            <p className="mb-4">
              Each IUCRC operates as a consortium of academic sites and member
              organizations that collectively fund and guide a portfolio of
              research projects.
            </p>
            <p>
              Industry and government members provide input
              on research priorities and evaluate proposed projects, while the
              academic sites lead the scientific work and training activities.
            </p>
          </div>

          <a
            href="https://iucrc.nsf.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md font-medium text-teal-ink underline underline-offset-2 hover:text-teal-ink-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
          >
            View IUCRC program on NSF.gov
            <ExternalLinkIcon className="h-3.5 w-3.5" />
            <ExternalLinkNote />
          </a>

          <div className="mt-12 rounded-xl bg-navy p-4 text-white sm:p-8 lg:p-10">
            <IucrcPartnershipDiagram />
          </div>
        </div>
      </section>
    </div>
  );
}
