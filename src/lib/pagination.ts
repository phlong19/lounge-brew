export function paginate<T>(items: T[], requested: string | string[] | undefined, pageSize: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const parsed = typeof requested === "string" && /^\d+$/.test(requested) ? Number(requested) : 1;
  const page = Math.min(totalPages, Math.max(1, parsed));
  return { items: items.slice((page - 1) * pageSize, page * pageSize), page, totalPages };
}

export function paginationPages(current: number, total: number): (number | "gap-left" | "gap-right")[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  const middle = Array.from({ length: total - 2 }, (_, index) => index + 2).filter(page => Math.abs(page - current) <= 1 || (current <= 3 && page <= 4) || (current >= total - 2 && page >= total - 3));
  return [1, ...(middle[0] > 2 ? ["gap-left" as const] : []), ...middle, ...(middle.at(-1)! < total - 1 ? ["gap-right" as const] : []), total];
}
