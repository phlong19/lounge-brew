"use client";

import {useMutation} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Flag } from "@/components/ui/flag";
import { Icon } from "@/components/ui/icon";
import { Stack, Status, Surface } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { headerStyles } from "@/lib/ui/home-styles";
import { cn } from "@/lib/utils";
import { locales } from "@/i18n/config";

export function LocaleSwitcher({ side = "bottom", align = "end", openOnHover = true }: { side?: "top" | "bottom"; align?: "start" | "end"; openOnHover?: boolean }) {
  const locale = useLocale();
  const t = useTranslations("Navigation");
  const router = useRouter();
  const [refreshing,startTransition]=useTransition();
  const changeLocale=useMutation({mutationFn:async(next:(typeof locales)[number])=>{
    const response=await fetch("/api/locale",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({locale:next})});
    if(!response.ok)throw new Error("Locale change failed");
  },retry:false});
  const pending=refreshing||changeLocale.isPending;
  const error=changeLocale.isError;
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  function select(next: (typeof locales)[number]) {
    if (pending) return;
    setOpen(false); trigger.current?.focus();
    if (next === locale) return;
    changeLocale.reset();
    startTransition(async () => {
      try {
        await changeLocale.mutateAsync(next);
        router.refresh();
      } catch { /* Mutation state exposes the translated error. */ }
    });
  }
  return <Surface data-language-switcher ref={root} className="relative w-fit" aria-busy={pending}
    onPointerEnter={event => { if (openOnHover && event.pointerType === "mouse") setOpen(true); }}
    onPointerLeave={() => { if (!root.current?.querySelector(":focus-visible")) setOpen(false); }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => {
      if (event.key === "Escape" && open) { event.preventDefault(); event.stopPropagation(); setOpen(false); trigger.current?.focus(); }
      if (event.key === "ArrowDown" && event.target === trigger.current) { event.preventDefault(); setOpen(true); requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>("[data-language-options] button")?.focus()); }
    }}>
    <Button ref={trigger} variant="ghost" className={cn(headerStyles.navLink, headerStyles.trigger, "min-w-11 justify-center")} aria-label={`${t("language")}: ${locale === "vi" ? t("vietnamese") : t("english")}`} aria-expanded={open} aria-controls={id} disabled={pending} onClick={() => setOpen(value => !value)}>
      <Flag locale={locale === "vi" ? "vi" : "en"} /><Typography as="span" variant="small" className="hidden sm:inline">{locale.toUpperCase()}</Typography><Icon name="chevronDown" className="hidden size-3.5 sm:block" />
    </Button>
    {open ? <Surface id={id} className={cn("absolute z-50 min-w-48", align === "start" ? "left-0" : "right-0", side === "top" ? "bottom-full pb-2" : "top-full pt-2")} data-language-options>
      <Surface tone="white" className="rounded-md p-2 shadow-lg"><Stack gap="xs" role="group" aria-label={t("language")}>{locales.map(value => <Button key={value} variant="ghost" className={cn(headerStyles.navLink, headerStyles.trigger, "w-full justify-start px-3")} aria-pressed={locale === value} disabled={pending} onClick={() => select(value)}><Flag locale={value} />{value === "vi" ? t("vietnamese") : t("english")}{locale === value ? <Icon name="check" className="ml-auto size-4" /> : null}</Button>)}</Stack></Surface>
    </Surface> : null}
    {error ? <Status className={cn("absolute top-full z-50 w-56 bg-white p-3 text-red-800", align === "start" ? "left-0" : "right-0")}>{t("languageError")}</Status> : null}
  </Surface>;
}
