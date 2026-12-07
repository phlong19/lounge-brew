import { redirect } from "next/navigation";
import AdminLayout from "@/app/admin/layout";
import { DemoNotice } from "@/components/layout/demo-notice";
import { Container, Main } from "@/components/ui/layout";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import messages from "../../../../../messages/vi.json";

export { metadata } from "@/app/admin/layout";
import { AlertMessage } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Inline, Stack, Surface } from "@/components/ui/layout";
import { AppLink } from "@/components/ui/link";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Typography } from "@/components/ui/typography";
import { requireStaff } from "@/lib/server/admin-api";
import { adminStyles } from "@/lib/ui/admin-styles";
import { formatEventDate } from "@/lib/utils";

const pageSize = 25;

const entities: Record<string, string> = {
  articles: "Bài viết",
  categories: "Danh mục",
  events: "Sự kiện",
  media_assets: "Hình ảnh",
  menu_items: "Món ăn",
  reservations: "Đặt bàn",
  seating_settings: "Sơ đồ chỗ ngồi",
  staff_members: "Nhân viên",
  video_settings: "Video",
};

const operations: Record<string, string> = {
  INSERT: "Tạo mới",
  UPDATE: "Cập nhật",
  DELETE: "Xóa",
};

const actions: Record<string, string> = {
  "reservations.status_changed": "Đổi trạng thái",
  "staff.access_disabled": "Vô hiệu hóa quyền truy cập",
  "staff.access_enabled": "Bật quyền truy cập",
  "staff.password_changed": "Đổi mật khẩu",
};

export default async function AuditPage({ searchParams }: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const staff = await requireStaff().catch(() => null);
  if (!staff) {
    const session = await createSupabaseServerClient();
    const result = await session?.auth.getUser();
    if (result?.error || !result?.data.user) redirect("/admin");
  }

  const isAdmin = staff?.role === "admin";
  const supabase = isAdmin ? staff.supabase : createSupabaseAdminClient();

  const { page: requested } = await searchParams;
  const page = typeof requested === "string" && /^[1-9]\d{0,4}$/.test(requested) ? Number(requested) : 1;
  const start = (page - 1) * pageSize;
  const result = supabase ? await supabase.from("audit_log")
    .select("id,table_name,operation,action,actor_id,actor_type,created_at")
    .order("id", { ascending: false })
    .range(start, start + pageSize) : null;
  const data = result?.data;
  const error = !result || result.error;

  const rows = data?.slice(0, pageSize) ?? [];
  const hasNext = (data?.length ?? 0) > pageSize && page < 99999;
  const actorIds = isAdmin
    ? [...new Set(rows.flatMap(row => row.actor_id ? [row.actor_id] : []))]
    : [];
  const names = new Map<string, string>();
  if (staff && actorIds.length) {
    const { data: actors } = await staff.supabase.from("staff_members")
      .select("user_id,display_name").in("user_id", actorIds);
    for (const actor of actors ?? []) names.set(actor.user_id, actor.display_name);
  }

  const content = (
    <Stack gap="lg">
      <Typography as="h1" variant="heading" className="text-2xl md:text-2xl">Nhật ký hoạt động</Typography>
      {error ? (
        <AlertMessage variant="destructive">
          <Inline className="justify-between">
            <Typography variant="small">Không thể tải nhật ký hoạt động.</Typography>
            <AppLink href={`/admin/audit?page=${page}`} className="underline">Thử lại</AppLink>
          </Inline>
        </AlertMessage>
      ) : (
        <>
          <Surface className={adminStyles.panel}>
            <Table aria-label="Nhật ký hoạt động">
              <TableHeader><TableRow>
                <TableHead>Thời gian</TableHead>
                <TableHead>Người thực hiện</TableHead>
                <TableHead>Mục</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                {rows.length ? rows.map(row => (
                  <TableRow key={row.id}>
                    <TableCell className="whitespace-nowrap">
                      <Typography as="time" dateTime={row.created_at} variant="small">{formatEventDate(row.created_at, "vi")}</Typography>
                    </TableCell>
                    <TableCell>{row.actor_type === "staff" ? (isAdmin && row.actor_id && names.get(row.actor_id)) || "Nhân viên" : row.actor_type === "guest" ? "Khách" : "Hệ thống"}</TableCell>
                    <TableCell>{entities[row.table_name] ?? row.table_name}</TableCell>
                    <TableCell>{(isAdmin ? actions[row.action] : undefined) ?? operations[row.operation] ?? "Thay đổi"}</TableCell>
                  </TableRow>
                )) : <TableEmpty columns={4}>{page === 1 ? "Chưa có hoạt động nào được ghi lại." : "Trang này không có mục nhật ký."}</TableEmpty>}
              </TableBody>
            </Table>
          </Surface>
          {page > 1 || hasNext ? (
            <Inline className="justify-center" gap="sm">
              {page > 1 ? <Button variant="outline" asChild><AppLink href={`/admin/audit?page=${page - 1}`}><Icon name="chevronLeft" />Trước</AppLink></Button> : null}
              <Typography variant="small">Trang {page}</Typography>
              {hasNext ? <Button variant="outline" asChild><AppLink href={`/admin/audit?page=${page + 1}`}>Sau<Icon name="chevronRight" /></AppLink></Button> : null}
            </Inline>
          ) : null}
        </>
      )}
    </Stack>
  );
  if (staff) return <AdminLayout>{content}</AdminLayout>;

  return (
    <>
      <DemoNotice label={messages.Site.demoNotice} />
      <Main lang="vi">
        <Container className={adminStyles.canvas}>{content}</Container>
      </Main>
    </>
  );
}
