// components/cards/MediaCard.tsx
import Image from "next/image";
import type { ElementType } from "react";
import Card from "./primitives/Card";
import { ExternalLinkIcon, ExternalLinkNote } from "../ExternalLinkIcon";

export type MediaCardProps = {
  title: string;
  dateLabel?: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
  external?: boolean;
  source: string;
  as?: ElementType;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "4/5";
};

export function MediaCard({
  title,
  dateLabel,
  imageSrc,
  imageAlt,
  href,
  external,
  source,
  as = "article",
  aspectRatio = "16/9",
}: MediaCardProps) {
  return (
    <Card
      as={as}
      href={href}
      external={external}
      className="h-full flex! flex-col"
    >
      <Card.Media ratio={aspectRatio} className="bg-slate-100">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </Card.Media>

      <Card.Body className="flex flex-col flex-1 border-t border-slate-100">
        {dateLabel && (
          <p className="text-xs text-slate-600 font-medium leading-snug">
            {dateLabel}
          </p>
        )}
        <Card.Title
          as="h3"
          className="mt-2 leading-snug line-clamp-3 mb-3"
        >
          {title}
        </Card.Title>

        {href && (
          <div className="mt-auto">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-ink leading-snug">
              {`Read on ${source}`}
              {external && (
                <>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                  <ExternalLinkNote />
                </>
              )}
            </span>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default MediaCard;
