import { ReservationDialog } from "@/components/lounge/reservation-dialog";
import { venueNow } from "@/lib/reservations/validation";

export function ReservationDialogData() {
  return <ReservationDialog today={venueNow().date} />;
}
