"use client";
import {formatDate} from "@/lib/dates";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselItem } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { Article, Container, Section, Stack, Surface } from "@/components/ui/layout";
import { Media } from "@/components/ui/media";
import { Reveal } from "@/components/ui/reveal";
import { Typography } from "@/components/ui/typography";
import source from "@/data/trixie-home.json";
import { archiveStyles } from "@/lib/ui/home-styles";
import type { AppLocale } from "@/i18n/config";

type ArchiveItem = typeof source.archive[number];
type ArchivePhoto = ArchiveItem & { image: ArchiveItem["image"] & { src: string } };
const archivePhotos = source.archive.filter((item): item is ArchivePhoto => Boolean(item.image.src));
export function HomeArchive({ locale }: { locale: AppLocale }) {
  const t = useTranslations("PreservedHome");
  const [selected, setSelected] = useState<ArchiveItem | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  return <Section id="album-anh" data-home-section="archive" aria-labelledby="archive-heading" className="bg-white">
    <Container><Carousel label={t("archiveTitle")} columns={4} controls={false} autoScroll paused={selected !== null} heading={<Reveal><Stack gap="sm"><Typography as="h2" variant="title" id="archive-heading">{t("archiveTitle")}</Typography><Typography variant="lead">{t("archiveDescription")}</Typography></Stack></Reveal>}>
      {archivePhotos.map((item, index) => <CarouselItem key={item.id} data-source-id={item.id}><Reveal delay={(index % 4) as 0 | 1 | 2 | 3}><Article>
        <Button variant="ghost" aria-haspopup="dialog" aria-label={t("openArchivePhoto", { name: item.title })} className={archiveStyles.trigger} onClick={event => { trigger.current = event.currentTarget; setSelected(item); }}>
          <Media src={item.image.src} alt={item.sourceTitle || item.title} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className={archiveStyles.image} />
          <Icon name="maximize" className={archiveStyles.expand} />
        </Button>
        <Stack gap="sm" className="pt-5"><Typography as="h3" variant="subheading">{item.title}</Typography>{item.date ? <Typography as="time" dateTime={item.date} variant="small">{formatDate(item.date)}</Typography> : null}</Stack>
      </Article></Reveal></CarouselItem>)}
    </Carousel></Container>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
      <DialogContent closeLabel={t("closeArchivePhoto")} aria-describedby={undefined} className={archiveStyles.dialog} onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus({ preventScroll: true }); }}>
        <DialogHeader><DialogTitle>{selected?.title}</DialogTitle></DialogHeader>
        {selected?.image.src ? <Surface className={archiveStyles.fullPhoto}><Media src={selected.image.src} alt={selected.sourceTitle || selected.title} fill fit="contain" sizes="(min-width:1024px) 960px, 100vw" /></Surface> : null}
      </DialogContent>
    </Dialog>
  </Section>;
}
