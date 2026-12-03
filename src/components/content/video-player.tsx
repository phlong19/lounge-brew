"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Embed } from "@/components/ui/embed";
import { Icon } from "@/components/ui/icon";
import { NativeVideo } from "@/components/ui/native-video";
import { Surface } from "@/components/ui/layout";
import { Media } from "@/components/ui/media";
import type { ParsedVideo } from "@/lib/video";
import { cn } from "@/lib/utils";

export function VideoPlayer({ video, title, className, playLabel }: {
  video: ParsedVideo;
  title: string;
  className?: string;
  playLabel?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (playing) frame.current?.focus();
  }, [playing]);

  const showPreview = playLabel && !playing && !video.native;
  const src = playing
    ? `${video.src}${video.src.includes("?") ? "&" : "?"}autoplay=1`
    : video.src;

  return (
    <Surface className={cn("relative aspect-video w-full overflow-hidden rounded-md bg-[#15201C]", className)}>
      {showPreview ? (
        <>
          <Media src="/trixie/stage.jpg" alt="" fill sizes="(min-width:1024px) 900px, 100vw" />
          <Button
            type="button"
            variant="ghost"
            className="absolute inset-0 h-full w-full bg-black/40 text-white hover:bg-black/50 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            aria-label={playLabel}
            onClick={() => setPlaying(true)}
          >
            <Surface className="grid size-14 place-items-center rounded-full bg-white text-[#15201C]">
              <Icon name="play" className="size-6 fill-current" />
            </Surface>
          </Button>
        </>
      ) : video.native ? (
        <NativeVideo src={video.src} title={title} />
      ) : (
        <Embed
          ref={frame}
          src={src}
          title={title}
          loading={playing ? "eager" : "lazy"}
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          className="absolute inset-0 h-full w-full"
        />
      )}
    </Surface>
  );
}
