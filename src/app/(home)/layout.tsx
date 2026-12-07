import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { LoadingTransitionProvider } from "@/components/content/landing-loading";

export default async function HomeLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return <LoadingTransitionProvider initialEnglish={locale === "en"}>{children}</LoadingTransitionProvider>;
}
