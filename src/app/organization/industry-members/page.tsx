import type { Metadata } from "next";
import MembershipSection from "../../components/organization/members/MembershipSection";
import { members, type MembershipTier } from "../../../data/members";
import PageHeader from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: "Industry members",
  description:
    "Clinical, industry, and government partners that fund and guide BRAIN Center research, listed by membership tier.",
  alternates: { canonical: "/organization/industry-members" },
};

const orderedTiers: MembershipTier[] = [
  "full",
  "associate",
  "in-kind",
  "affiliate",
];

export default function MembersPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Organization"
        title="Industry members"
        description="Clinical, industry, and government partners collaborating with the BRAIN Center to advance and apply neurotechnology research."
      />
      <section className="shell py-12 md:py-16">
        <div className="space-y-12">
          {orderedTiers.map((tier) => {
            const tierMembers = members.filter((m) => m.tier === tier);
            return (
              <MembershipSection
                key={tier}
                tier={tier}
                members={tierMembers}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}