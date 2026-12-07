"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Label } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { Stack } from "@/components/ui/layout";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Typography } from "@/components/ui/typography";
import { adminRequest } from "@/lib/admin/client";
import { formatDate } from "@/lib/dates";
import { controlStyles } from "@/lib/ui/styles";
import { cn } from "@/lib/utils";

type Programme = { id: string; performer: string; date: string };
type ProgrammePage = { items: Programme[]; nextPage: number | null };

const allLabel = "Tất cả chương trình";

export function ReservationProgrammeFilter({ value, onChange }: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const query = useInfiniteQuery({
    queryKey: ["admin", "reservation-programmes"],
    queryFn: ({ pageParam, signal }): Promise<ProgrammePage> =>
      adminRequest(`/api/admin/reservations/programmes?page=${pageParam}`, { signal }),
    initialPageParam: 1,
    getNextPageParam: page => page.nextPage ?? undefined,
    enabled: open,
  });
  const programmes = [...new Map(query.data?.pages.flatMap(page => page.items.map(item => [item.id, item] as const))).values()];
  const selected = programmes.find(item => item.id === value);
  const label = (item: Programme) => `${item.performer} · ${formatDate(item.date)}`;

  function choose(id: string) {
    onChange(id);
    setOpen(false);
  }

  return (
    <Field>
      <Label>Chương trình</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" aria-label={`Chương trình · ${selected ? label(selected) : allLabel}`} className={cn(controlStyles, "min-w-0 justify-between gap-3 px-3 text-left font-normal")}>
            <Typography as="span" className="truncate">{selected ? label(selected) : allLabel}</Typography>
            <Icon name="chevronDown" className="shrink-0" />
          </Button>
        </PopoverTrigger>
        <PopoverContent aria-label="Chọn chương trình" align="start" className="max-h-80 w-[min(26rem,calc(100vw-2rem))] overflow-y-auto p-1">
          <Stack gap="none">
            <Button variant="ghost" aria-pressed={value === "all"} className="justify-start aria-pressed:bg-stone-100" onClick={() => choose("all")}>{allLabel}</Button>
            {programmes.map(item => (
              <Button key={item.id} variant="ghost" aria-pressed={value === item.id} className="h-auto min-h-11 justify-start whitespace-normal text-left aria-pressed:bg-stone-100" onClick={() => choose(item.id)}>
                {label(item)}
              </Button>
            ))}
            {query.isPending && <Typography variant="small" role="status" className="p-3">Đang tải chương trình…</Typography>}
            {query.isError && <Typography variant="small" role="alert" className="p-3">Không thể tải chương trình.</Typography>}
            {query.hasNextPage ? (
              <Button variant="ghost" disabled={query.isFetching} className="justify-start border-t border-stone-200" onClick={() => void query.fetchNextPage()}>
                {query.isFetchingNextPage ? "Đang tải…" : "Tải thêm chương trình"}
              </Button>
            ) : query.isError ? (
              <Button variant="ghost" onClick={() => void query.refetch()}>Thử lại</Button>
            ) : null}
          </Stack>
        </PopoverContent>
      </Popover>
    </Field>
  );
}
