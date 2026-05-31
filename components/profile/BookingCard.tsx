import type { IBooking, BookingStatus } from "@/models/Booking";

const STATUS_STYLES: Record<BookingStatus, string> = {
  pending:   "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  confirmed: "bg-green-500/10 text-green-400 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default function BookingCard({ booking }: { booking: IBooking }) {
  return (
    <div className="rounded-sm border border-border p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <p className="font-semibold">{booking.service}</p>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[booking.status]}`}
          >
            {booking.status}
          </span>
        </div>
        <p className="text-sm text-muted">
          with <span className="text-foreground">{booking.barberName}</span>
        </p>
        {booking.notes && (
          <p className="text-xs text-muted italic">&ldquo;{booking.notes}&rdquo;</p>
        )}
      </div>
      <div className="text-right shrink-0 text-sm text-muted">
        <p>{booking.preferredDate}</p>
        <p>{booking.preferredTime}</p>
      </div>
    </div>
  );
}
