import type { Metadata } from "next";
import Image from "next/image";
import {
  ExternalLinkIcon,
  ExternalLinkNote,
} from "@/app/components/ExternalLinkIcon";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support neurotechnology research and innovation at the BRAIN Center through the University of Houston giving portal.",
  alternates: { canonical: "/donate" },
};

const GIVING_PORTAL_URL = "https://giving.uh.edu/gift";
const GIVING_FUND_NAME = "Brain Gifts";
const NSF_AWARD_URL =
  "https://www.nsf.gov/awardsearch/show-award?AWD_ID=2137255";

export default function DonatePage() {
  return (
    <>
      <section>
        <div className="shell py-12 md:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="max-w-[20ch] text-3xl font-semibold leading-tight text-ink md:text-4xl">
                Give through the University of Houston
              </h1>

              <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-ink-muted">
                Gifts support student training, joint research and safe,
                reliable neurotechnology.
              </p>

              <a
                href={GIVING_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-teal-ink px-5 py-2.5 text-[0.9375rem] font-semibold text-white motion-safe:transition-colors motion-safe:duration-150 hover:bg-teal-ink-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2 sm:w-auto"
              >
                Give at giving.uh.edu
                <ExternalLinkIcon className="h-3.5 w-3.5" />
                <ExternalLinkNote />
              </a>

              <p className="mt-4 text-[0.9375rem] leading-normal text-ink-muted">
                On the portal, search for{" "}
                <strong className="font-semibold text-ink">
                  {GIVING_FUND_NAME}
                </strong>{" "}
                to find the fund.
              </p>
            </div>

            <Image
              src="/images/hero/piano-eeg.webp"
              alt="A pianist in a red dress wearing an EEG cap plays a grand piano"
              width={3240}
              height={2160}
              sizes="(min-width: 576px) 576px, 100vw"
              priority
              className="h-auto w-full max-w-xl rounded-xl"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200">
        <div className="shell py-12 md:py-16">
          <div className="max-w-[65ch]">
            <h2 className="text-xl font-semibold leading-tight text-ink">
              Why your gift matters
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              The BRAIN Center brings together the University of Houston,
              Arizona State University and partner institutions to turn
              interdisciplinary brain research into neurotechnology that is
              safe, reliable and useful.
            </p>
            <p className="mt-4 text-sm leading-normal text-ink-subtle">
              The BRAIN Center is a U.S. National Science Foundation (NSF)
              Industry-University Cooperative Research Center, supported under{" "}
              <a
                href={NSF_AWARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-teal-ink underline underline-offset-2 hover:text-teal-ink-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2"
              >
                NSF Award No. 2137255
                <ExternalLinkIcon className="ml-1 inline h-3.5 w-3.5" />
                <ExternalLinkNote />
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
