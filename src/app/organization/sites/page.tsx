import type { Metadata } from "next";
import Partners from "@/app/components/Partners";
import SitesClient from "./SitesClient";

export const metadata: Metadata = {
  title: "Sites",
  description:
    "BRAIN Center partner universities and collaborating institutions across the United States and worldwide.",
  alternates: { canonical: "/organization/sites" },
};

export default function SitesPage() {
  return (
    <>
      <SitesClient />
      {/* The map is not reachable by every user, so the same sites are listed here as plain links. */}
      <Partners />
    </>
  );
}
