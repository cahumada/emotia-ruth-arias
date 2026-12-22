import type { Metadata } from "next";
import { HomePage } from "@/features/home/HomePage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Ruth Arias | Psicóloga clínica",
  description:
    "Ruth Arias, psicóloga clínica. Psicoterapia individual online desde una perspectiva emocional y vincular.",
  robots: siteConfig.robots,
};

export default function Home() {
  return <HomePage />;
}
