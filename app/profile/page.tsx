import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { authOptions } from "@/lib/authOptions";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import User from "@/models/User";
import type { IBooking } from "@/models/Booking";
import type { Metadata } from "next";
import BookingCard from "@/components/profile/BookingCard";

export const metadata: Metadata = { title: "My Profile" };

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/auth/signin?callbackUrl=/profile");
  }

  await connectDB();

  const [dbUser, bookings] = await Promise.all([
    User.findOne({ email: session.user.email }).lean(),
    Booking.find({ userEmail: session.user.email })
      .sort({ createdAt: -1 })
      .lean() as Promise<IBooking[]>,
  ]);

  const memberSince = dbUser
    ? new Date((dbUser as { createdAt: Date }).createdAt).toLocaleDateString("en-US", {
        month: "long",
        year:  "numeric",
      })
    : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* User card */}
      <section className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 border-b border-border pb-10">
        {session.user.image ? (
          <Image
            src={session.user.image}
            alt={session.user.name ?? "Avatar"}
            width={80}
            height={80}
            className="rounded-full border-2 border-brand-gold"
          />
        ) : (
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand-gold/20 text-2xl font-bold text-brand-gold">
            {(session.user.name ?? "U")[0].toUpperCase()}
          </div>
        )}
        <div>
          <h1 className="font-display text-2xl font-bold">{session.user.name}</h1>
          <p className="mt-0.5 text-sm text-muted">{session.user.email}</p>
          {memberSince && (
            <p className="mt-1 text-xs text-muted">Member since {memberSince}</p>
          )}
        </div>
      </section>

      {/* Booking history */}
      <section>
        <h2 className="mb-6 font-display text-xl font-semibold tracking-wide">
          Booking History
        </h2>

        {bookings.length === 0 ? (
          <div className="rounded-sm border border-dashed border-border py-16 text-center">
            <p className="text-muted">No bookings yet.</p>
            <a
              href="/booking"
              className="mt-4 inline-block border border-brand-gold px-6 py-2.5 text-sm font-semibold tracking-widest text-brand-gold hover:bg-brand-gold hover:text-background transition-all"
            >
              BOOK NOW
            </a>
          </div>
        ) : (
          <ul className="space-y-4">
            {bookings.map((b) => (
              <li key={String(b._id)}>
                <BookingCard booking={b} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
