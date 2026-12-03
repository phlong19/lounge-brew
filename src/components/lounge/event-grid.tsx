import { getTranslations } from "next-intl/server";
import { ListingPagination } from "@/components/ui/listing-pagination";
import { Icon } from "@/components/ui/icon";
import { Article, Grid, Inline, Stack, Surface } from "@/components/ui/layout";
import { AppLink } from "@/components/ui/link";
import { Media } from "@/components/ui/media";
import { Typography } from "@/components/ui/typography";
import { formatDate } from "@/lib/dates";
import { localizeEvent } from "@/lib/menu/map-menu";
import { paginate } from "@/lib/pagination";
import { getPublicEventSchedule } from "@/lib/server/event-extras";
import { showListingStyles as s } from "@/lib/ui/home-styles";
import type { AppLocale } from "@/i18n/config";

export async function EventGrid({
  locale,
  requestedPage,
}: {
  locale: AppLocale;
  requestedPage?: string | string[];
}) {
  const [t, schedule] = await Promise.all([
    getTranslations("Shows"),
    getPublicEventSchedule().catch(() => null),
  ]);
  if (!schedule) return <Typography role="alert">{t("scheduleUnavailable")}</Typography>;
  if (!schedule.length) return <Typography tone="muted">{t("empty")}</Typography>;

  const { items, page, totalPages } = paginate(schedule, requestedPage, 8);
  const firstPoster = items.findIndex(({ event }) => Boolean(event.cover_image_url));
  const time = new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Ho_Chi_Minh",
  });

  return (
    <Stack gap="xl">
      <Grid className="grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ event: row, past }, index) => {
          const event = localizeEvent(locale, row);
          return (
            <Article key={event.id} className="group">
              <AppLink href={`/mini-show/${event.id}`} className={s.card}>
                <Surface className={s.poster} tone="paper">
                  {event.coverImageUrl ? (
                    <Media
                      src={event.coverImageUrl}
                      alt=""
                      fill
                      fit="cover"
                      loading={index === firstPoster ? "eager" : undefined}
                      fetchPriority={index === firstPoster ? "high" : undefined}
                      sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                    />
                  ) : (
                    <Stack className="h-full items-center justify-center">
                      <Icon name="music" className="size-12" />
                    </Stack>
                  )}
                </Surface>
                <Stack gap="sm" className={s.footer}>
                  <Inline gap="sm" className={s.date}>
                    <Typography as="time" dateTime={event.eventDate} variant="caption">
                      {formatDate(event.eventDate)} · {time.format(new Date(event.eventDate))}
                    </Typography>
                    {past && (
                      <Typography as="span" variant="caption" className={s.past}>
                        {t("pastShow")}
                      </Typography>
                    )}
                  </Inline>
                  <Inline gap="sm" className={s.titleRow}>
                    <Typography as="h2" variant="subheading">{event.performerName}</Typography>
                    <Surface className={s.arrow} aria-hidden="true">
                      <Icon name="arrowUpRight" className="size-4" />
                    </Surface>
                  </Inline>
                </Stack>
              </AppLink>
            </Article>
          );
        })}
      </Grid>
      <ListingPagination page={page} totalPages={totalPages} pathname="/mini-show" anchor="lich-dien" />
    </Stack>
  );
}
