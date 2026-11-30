import {PublicDataBoundary} from "@/components/lounge/public-data-boundary";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { EventGrid } from "@/components/lounge/event-grid";
import { Container, Main, Section, Stack } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import type { AppLocale } from "@/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Shows");
  return { title: t("title") };
}
export default async function EventsPage({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  const [locale, t, params] = await Promise.all([
    getLocale(),
    getTranslations("Shows"),
    searchParams,
  ]);
  return (
    <PublicDataBoundary>
      <SiteHeader active="events" />
      <Main id="main-content">
        <Section>
          <Container>
            <Stack id="lich-dien" gap="xl" className="scroll-mt-32">
              <Stack gap="md">
                <Typography as="h1" variant="display" tone="brand">
                  {t("title")}
                </Typography>
                <Typography variant="lead" tone="muted" className="max-w-2xl">
                  {t("description")}
                </Typography>
              </Stack>
              <EventGrid locale={locale as AppLocale} requestedPage={params.page} />
            </Stack>
          </Container>
        </Section>
      </Main>
      <SiteFooter reveal />
    </PublicDataBoundary>
  );
}
