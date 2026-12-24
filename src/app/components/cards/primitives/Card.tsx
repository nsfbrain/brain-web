import type { ElementType, ReactNode } from "react";

type BaseCardProps = {
  as?: ElementType;
  href?: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
};

// A card href is external when it is set and is not a site-relative path.
export function isExternalHref(href: string | undefined): boolean {
  return href !== undefined && !href.startsWith("/");
}

function CardRoot({
  as = "article",
  href,
  external,
  className = "",
  children,
}: BaseCardProps) {
  const Cmp: ElementType = (href ? "a" : as) as ElementType;
  const attrs = href
    ? {
        href,
        target: external ? "_blank" : undefined,
        rel: external ? "noopener noreferrer" : undefined,
      }
    : {};

  // Resting card: border, no shadow. Only linked cards react to hover and focus (design guide B5.2, B6.5).
  const interactiveClasses = href
    ? [
        // Only linked cards carry `group`, so descendants' group-hover:* styles never fire on unlinked cards.
        "group hover:shadow-md hover:border-slate-300 motion-safe:transition-[box-shadow,border-color] duration-150 focus:outline-hidden",
        // Teal ink, not brand teal: cards sit on white, where brand teal is
        // 2.99:1 and fails WCAG 1.4.11 (3:1 for non-text). Teal ink is 5.57:1.
        // White is the focus colour on --midnight-blue surfaces (Header).
        "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--teal-ink)]",
      ].join(" ")
    : "";

  return (
    <Cmp
      {...attrs}
      className={[
        "block overflow-hidden rounded-xl border border-slate-200 bg-white",
        interactiveClasses,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
      {href && external && <span className="sr-only"> (opens in a new tab)</span>}
    </Cmp>
  );
}

type MediaProps = {
  children: ReactNode;      // pass your <Image/> or <img/>
  ratio?: "16/9" | "4/3" | "3/4" | "1/1" | "4/5" | "5/6"; // defaults to 16/9
  className?: string;
};
function CardMedia({ children, ratio = "16/9", className = "" }: MediaProps) {
  const style = { aspectRatio: ratio.replace("/", " / ") };
  return (
    <div className={["relative w-full overflow-hidden", className].join(" ")} style={style}>
      {children}
    </div>
  );
}

type BodyProps = { children: ReactNode; className?: string };
function CardBody({ children, className = "" }: BodyProps) {
  return <div className={["p-5 bg-white text-ink", className].join(" ")}>{children}</div>;
}

type TextProps = { children: ReactNode; className?: string; as?: ElementType };
function CardTitle({ children, className = "", as: T = "h3" }: TextProps) {
  const TitleCmp = T as ElementType;
  return <TitleCmp className={["text-lg font-semibold leading-[1.35]", className].join(" ")}>{children}</TitleCmp>;
}
function CardMeta({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={["mt-1 text-sm text-ink-subtle", className].join(" ")}>{children}</p>;
}
function CardSummary({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={["mt-2 text-ink-muted line-clamp-3", className].join(" ")}>{children}</p>;
}

const Card = Object.assign(CardRoot, {
  Media: CardMedia,
  Body: CardBody,
  Title: CardTitle,
  Meta: CardMeta,
  Summary: CardSummary,
});

export default Card;