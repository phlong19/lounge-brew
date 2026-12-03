"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { EventTicket } from "@/components/lounge/home-ticket-shows";
import { EventPosterCard } from "@/components/lounge/event-poster-card";
import { TicketShowcase } from "@/components/lounge/event-showcase";
import { PublicQueryState } from "@/components/lounge/public-query-state";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselItem } from "@/components/ui/carousel";
import { Icon } from "@/components/ui/icon";
import { Container, Inline, Section, Stack, Surface } from "@/components/ui/layout";
import { AppLink } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Typography } from "@/components/ui/typography";
import { ticketStyles } from "@/lib/ui/ticket-styles";
import { surfaceStyles } from "@/lib/ui/styles";
import type { AppLocale } from "@/i18n/config";
import type { LocalizedEvent } from "@/types/domain";

const eventViews = ["showcase", "carousel", "normal"] as const;

export function HomeEventCarousel({ events, locale, loading, error, retry }: {
  events: LocalizedEvent[]; locale: AppLocale; loading: boolean; error: boolean; retry: () => void;
}) {
  const t = useTranslations("PreservedHome"), labels = useTranslations("EventView");
  const shows = useTranslations("Shows");
  const [view, setView] = useState<(typeof eventViews)[number]>("showcase");
  const [paused, setPaused] = useState(false);
  const normal = view === "normal";
  const firstPoster = events.findIndex(event => Boolean(event.coverImageUrl));
  const playbackLabel = labels(paused ? "play" : "pause");
  const id = useId();
  const heading = <Reveal><Stack gap="sm"><Inline gap="md" className="flex-wrap items-center">
    <Typography as="h2" variant="title" id={`${id}-heading`}>{t("showsTitle")}</Typography>
    <Inline gap="xs" className="flex-nowrap" role="group" aria-label={labels("viewLabel")}>
      {eventViews.map((option, index) => (
        <Button
          key={option}
          type="button"
          size="icon"
          variant="ghost"
          className="size-11 border border-white/20 hover:bg-white/15 hover:text-inherit aria-pressed:border-[#FFFAE7] aria-pressed:bg-[#FFFCF2] aria-pressed:text-[#0C1512]"
          aria-label={labels(option)}
          aria-pressed={view === option}
          aria-controls={`${id}-items`}
          onClick={() => setView(option)}
        >
          {index + 1}
        </Button>
      ))}
    </Inline>
    {view === "showcase" && events.length > 1 ? (
      <TooltipProvider delayDuration={250}><Tooltip>
        <TooltipTrigger asChild>
          <Button type="button" variant="ghost" size="icon" className="size-11 hover:bg-white/15 hover:text-inherit" aria-label={playbackLabel} onClick={() => setPaused((current) => !current)}>
            <Icon name={paused ? "play" : "pause"} />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{playbackLabel}</TooltipContent>
      </Tooltip></TooltipProvider>
    ) : null}
  </Inline><Typography variant="lead">{t("showsDescription")}</Typography></Stack></Reveal>;
  const allShows = <Reveal delay={1}><Button asChild variant="outline"><AppLink href="/mini-show">{t("allShows")}<Icon name="arrowUpRight" /></AppLink></Button></Reveal>;
  return (
    <Section id="shows" data-home-section="shows" data-event-view={view} aria-labelledby={`${id}-heading`} className={normal ? surfaceStyles.evening : ticketStyles.section}>
      <Container>
        <Inline className="items-end justify-between gap-6">
          {heading}
          {allShows}
        </Inline>
      </Container>
      <Surface id={`${id}-items`} className="mt-6">
        {loading || !events.length ? (
          <Container>
            {loading ? <PublicQueryState error={error} english={locale === "en"} retry={retry} /> : <Typography variant="lead">{shows("empty")}</Typography>}
          </Container>
        ) : view === "showcase" ? (
          <TicketShowcase events={events} locale={locale} title={t("showsTitle")} loop autoplay={!paused} prioritizeInitialPoster />
        ) : (
          <Container>
            <Carousel label={t("showsTitle")} heading={null} headerClassName="mb-4 md:mb-4" columns={4} autoplay showCounter={false} indicators indicatorTone="inverse">
              {events.map((event, index) => (
                <CarouselItem key={event.id} data-source-id={event.id}>
                  <Reveal delay={(index % 4) as 0 | 1 | 2 | 3}>
                    {normal ? <EventPosterCard event={event} locale={locale} prioritizePoster={index === firstPoster} /> : <EventTicket event={event} locale={locale} prioritizePoster={index === firstPoster} />}
                  </Reveal>
                </CarouselItem>
              ))}
            </Carousel>
          </Container>
        )}
      </Surface>
    </Section>
  );
}
