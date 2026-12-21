// src/components/organization/members/MembershipSection.tsx

import type { FC } from "react";
import MemberLogoCard from "../../../components/cards/MemberLogoCard";
import type { MemberOrg, MembershipTier } from "../../../../data/members";
import { tierMetadata } from "../../../../data/members";


type MembershipSectionProps = {
  tier: MembershipTier;
  members: MemberOrg[];
};

const MembershipSection: FC<MembershipSectionProps> = ({ tier, members }) => {
  if (!members.length) return null;

  const meta = tierMetadata[tier];

  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          {meta.label}
        </h2>
        {meta.description && (
          <p className="mt-1 max-w-[65ch] text-sm text-slate-600">
            {meta.description}
          </p>
        )}
      </header>

      <div className="flex flex-wrap justify-center gap-6">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex w-[calc((100%-1.5rem)/2)] sm:w-[calc((100%-3rem)/3)] md:w-[calc((100%-4.5rem)/4)] lg:w-[calc((100%-6rem)/5)]"
          >
            <MemberLogoCard
              name={member.name}
              logoSrc={member.logoSrc}
              website={member.website}
              alt={member.alt}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MembershipSection;