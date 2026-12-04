import Image from "next/image";
import Card from "./primitives/Card";

export interface PortraitCardProps {
  name: string;
  subtitle?: string;
  role?: string;
  affiliation?: string;
  src?: string;
  href?: string;
  alt?: string;
}

export default function PortraitCard({
  name,
  subtitle,
  role,
  affiliation,
  src,
  href,
  alt,
}: PortraitCardProps) {
  return (
    <Card href={href} className="flex flex-col">
      <Card.Media ratio="4/5" className={src ? "bg-white" : "bg-slate-100 flex items-center justify-center"}>
        {src ? (
          <Image
            src={src}
            alt={alt ?? name}
            fill
            className="object-cover motion-safe:transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
          />
        ) : (
          <span className="text-slate-600 text-xs uppercase font-bold tracking-widest">
            No Photo
          </span>
        )}
      </Card.Media>
      <Card.Body className="flex flex-col flex-1">
        <h2 className="text-sm font-bold line-clamp-2 leading-tight group-hover:text-teal-ink motion-safe:transition-colors">
          {name}
        </h2>
        {role && (
          <p className="mt-1 text-xs text-slate-700 font-medium">{role}</p>
        )}
        {affiliation && (
          <p className="mt-1 text-xs text-slate-600 line-clamp-2">{affiliation}</p>
        )}
        {!role && !affiliation && subtitle && (
          <p className="mt-2 text-xs text-slate-600 line-clamp-2 font-medium">
            {subtitle}
          </p>
        )}
      </Card.Body>
    </Card>
  );
}
