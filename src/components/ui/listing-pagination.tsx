import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { AppLink } from "@/components/ui/link";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from "@/components/ui/pagination";
import { paginationPages } from "@/lib/pagination";

export function ListingPagination({ page, totalPages, pathname, anchor, view }: {
  page: number;
  totalPages: number;
  pathname: "/mini-show" | "/tin-tuc";
  anchor: string;
  view?: "list";
}) {
  const t = useTranslations("Listing");
  if (totalPages < 2) return null;

  function href(target: number) {
    return {
      pathname,
      query: { ...(target > 1 ? { page: target } : {}), ...(view ? { view } : {}) },
      hash: anchor,
    };
  }

  return (
    <Pagination aria-label={t("pagination")}>
      <PaginationContent>
        <PaginationItem>
          <Button asChild variant="ghost" size="icon">
            <AppLink href={href(Math.max(1, page - 1))} aria-label={t("previous")} aria-disabled={page === 1}>
              <Icon name="chevronLeft" />
            </AppLink>
          </Button>
        </PaginationItem>
        {paginationPages(page, totalPages).map((number) => (
          <PaginationItem key={number}>
            {typeof number === "number" ? (
              <Button asChild variant={page === number ? "primary" : "ghost"} size="icon">
                <AppLink href={href(number)} aria-label={t("page", { number })} aria-current={page === number ? "page" : undefined}>
                  {number}
                </AppLink>
              </Button>
            ) : <PaginationEllipsis />}
          </PaginationItem>
        ))}
        <PaginationItem>
          <Button asChild variant="ghost" size="icon">
            <AppLink href={href(Math.min(totalPages, page + 1))} aria-label={t("next")} aria-disabled={page === totalPages}>
              <Icon name="chevronRight" />
            </AppLink>
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
