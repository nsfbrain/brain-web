import Image from "next/image";
import Card, { isExternalHref } from "./primitives/Card";
import PersonInitials from "./PersonInitials";

/**
 * One card for every roster person (faculty, students, staff, leadership).
 * Presentational only: the page resolves the link and passes finished strings.
 * Sizing rules and the evidence behind them: design guide, people cards note.
 */
type Props = {
  name: string;
  role?: string;
  university?: string;
  src?: string;
  href?: string;
  /** 3/4 for faculty and leadership, 4/5 for students and staff (design guide B6.9). */
  ratio: "3/4" | "4/5";
  /** h3 when the grid sits under a section h2 (leadership). */
  titleAs?: "h2" | "h3";
  /** Preload the photo. Set for the first row only, since it is the likely LCP element. */
  preload?: boolean;
};

export default function PersonCard({ name, role, university, src, href, ratio, titleAs: Title = "h2", preload }: Props) {
  return (
    <Card href={href} external={isExternalHref(href)} className="flex h-full flex-col">
      <Card.Media ratio={ratio} className="bg-slate-100">
        {src ? (
          <Image
            src={src}
            alt={href ? "" : name}
            fill
            preload={preload}
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover object-top motion-safe:transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <PersonInitials name={name} />
        )}
      </Card.Media>
      <Card.Body className="flex flex-1 flex-col max-sm:p-4">
        <Title className="text-sm font-bold leading-tight text-ink md:text-base group-hover:text-teal-ink motion-safe:transition-colors">
          {name}
        </Title>
        {role && (
          <p className="mt-1.5 text-xs font-medium leading-snug text-slate-600">{role}</p>
        )}
        {university && (
          <p className="mt-1 text-xs leading-snug text-ink-subtle">{university}</p>
        )}
      </Card.Body>
    </Card>
  );
}
