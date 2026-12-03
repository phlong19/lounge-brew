import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { ListingPagination } from "@/components/ui/listing-pagination";
import { Icon } from "@/components/ui/icon";
import {
  Article,
  Container,
  Grid,
  Inline,
  Main,
  Section,
  Stack,
  Surface,
} from "@/components/ui/layout";
import { AppLink } from "@/components/ui/link";
import { Media } from "@/components/ui/media";
import { Typography } from "@/components/ui/typography";
import type { AppLocale } from "@/i18n/config";
import { localizeArticles } from "@/lib/menu/map-menu";
import { paginate } from "@/lib/pagination";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/dates";
import { getLoungeData } from "@/lib/server/lounge-data";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Stories");
  return { title: t("title") };
}
export default async function JournalPage({ searchParams }: {
  searchParams: Promise<{ page?: string | string[]; view?: string | string[] }>;
}) {
  const [t, labels, locale, data, params] = await Promise.all([
    getTranslations("Stories"),
    getTranslations("Listing"),
    getLocale(),
    getLoungeData(),
    searchParams,
  ]);
  const articles = localizeArticles(locale as AppLocale, data.articles);
  const view = params.view === "list" ? "list" : "grid";
  const list = view === "list";
  const { items, page, totalPages } = paginate(articles, params.page, 12);
  return (
    <>
      <SiteHeader active="journal" />
      <Main id="main-content">
        <Section>
          <Container>
            <Stack id="danh-sach-tin-tuc" gap="xl" className="scroll-mt-32">
              <Inline className="justify-between">
                <Typography as="h1" variant="display" tone="brand">{t("title")}</Typography>
                {articles.length ? (
                  <Inline gap="xs" role="group" aria-label={labels("view")}>
                    {(["grid", "list"] as const).map((option) => (
                      <Button key={option} asChild variant={view === option ? "primary" : "outline"}>
                        <AppLink
                          href={{ pathname: "/tin-tuc", query: { ...(page > 1 ? { page } : {}), ...(option === "list" ? { view: option } : {}) } }}
                          aria-current={view === option ? "true" : undefined}
                          scroll={false}
                        >
                          <Icon name={option === "grid" ? "grid" : "list"} />
                          {labels(option)}
                        </AppLink>
                      </Button>
                    ))}
                  </Inline>
                ) : null}
              </Inline>
              {articles.length ? (
                <Grid data-journal-view={view} className={cn("gap-6", list ? "w-full grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-4")}>
                  {items.map((article) => {
                    const excerpt = article.content
                      .replace(/<[^>]*>/g, " ")
                      .replace(/&amp;/g, "&")
                      .replace(/\s+/g, " ")
                      .trim();
                    return (
                      <Article key={article.id}>
                        <AppLink
                          href={`/tin-tuc/${article.slug}`}
                          className={cn("group flex h-full flex-col overflow-hidden rounded-lg border border-[#15201C]/15 bg-white transition-[background-color,border-color,box-shadow] hover:border-[#2E7017] hover:bg-[#FFFCF2] hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#2E7017] focus-visible:ring-offset-2 motion-reduce:transition-none", list && "flex-row")}
                        >
                          {article.thumbnailUrl ? (
                            <Surface className={cn("relative aspect-[16/10] overflow-hidden bg-[#F1EEE7]", list && "w-28 shrink-0 self-stretch sm:w-52 lg:w-64")}>
                              <Media
                                src={article.thumbnailUrl}
                                alt=""
                                fill
                                sizes={list ? "(min-width:1024px) 256px, (min-width:640px) 208px, 112px" : "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"}
                                className="transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                              />
                            </Surface>
                          ) : null}
                          <Stack gap="sm" className={cn("flex-1 p-4 md:p-5", list && "justify-center")}>
                            {article.publishedAt ? (
                              <Typography as="time" dateTime={article.publishedAt} variant="caption" tone="muted">
                                {formatDate(article.publishedAt)}
                              </Typography>
                            ) : null}
                            <Inline className="flex-nowrap items-start justify-between" gap="sm">
                              <Typography as="h2" variant="subheading" className={cn("underline-offset-4 group-hover:text-[#2E7017] group-focus-visible:underline", list && "max-sm:text-base")}>
                                {article.title}
                              </Typography>
                              <Icon name="arrowUpRight" className="mt-1 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
                            </Inline>
                            {excerpt ? (
                              <Typography variant="small" tone="muted" className={cn("line-clamp-3", list && "max-sm:line-clamp-2")}>
                                {excerpt.length > 240 ? `${excerpt.slice(0, 240).replace(/\s+\S*$/, "")}…` : excerpt}
                              </Typography>
                            ) : null}
                          </Stack>
                        </AppLink>
                      </Article>
                    );
                  })}
                </Grid>
              ) : (
                <Typography tone="muted">{t("empty")}</Typography>
              )}
              <ListingPagination page={page} totalPages={totalPages} pathname="/tin-tuc" anchor="danh-sach-tin-tuc" view={list ? "list" : undefined} />
            </Stack>
          </Container>
        </Section>
      </Main>
      <SiteFooter />
    </>
  );
}
