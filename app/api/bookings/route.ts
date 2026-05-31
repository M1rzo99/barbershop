import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import User from "@/models/User";
import { authOptions } from "@/lib/authOptions";
import { sendTelegram } from "@/lib/telegram";
import { sendEmail } from "@/lib/email";

const bookingSchema = z.object({
  name:          z.string().min(2, "Name must be at least 2 characters"),
  phone:         z.string().min(7, "Enter a valid phone number"),
  barberName:    z.string().min(1, "Please select a barber"),
  service:       z.string().min(1, "Please select a service"),
  preferredDate: z.string().min(1, "Please choose a date"),
  preferredTime: z.string().min(1, "Please choose a time"),
  notes:         z.string().max(400).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body   = await req.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    const data    = parsed.data;
    const session = await getServerSession(authOptions);

    await connectDB();

    let userId    = undefined;
    let userEmail = data.phone; // fallback identifier

    if (session?.user?.email) {
      const user = await User.findOne({ email: session.user.email });
      if (user) {
        userId    = user._id;
        userEmail = session.user.email;
      }
    }

    const booking = await Booking.create({
      userId:        userId ?? new (await import("mongoose")).default.Types.ObjectId(),
      userEmail,
      barberName:    data.barberName,
      service:       data.service,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      notes:         data.notes,
      status:        "pending",
    });

    // Notify owner — fire-and-forget
    const ownerEmail = process.env.OWNER_EMAIL;
    const message    = `<b>New Booking Request</b>\n\nName: ${data.name}\nPhone: ${data.phone}\nBarber: ${data.barberName}\nService: ${data.service}\nDate: ${data.preferredDate} at ${data.preferredTime}${data.notes ? `\nNote: ${data.notes}` : ""}`;

    sendTelegram(message).catch(console.error);

    if (ownerEmail) {
      sendEmail({
        to:      ownerEmail,
        subject: `New Booking — ${data.name} (${data.preferredDate})`,
        html:    `<p><strong>New booking request received:</strong></p>
<ul>
  <li>Name: ${data.name}</li>
  <li>Phone: ${data.phone}</li>
  <li>Barber: ${data.barberName}</li>
  <li>Service: ${data.service}</li>
  <li>Date: ${data.preferredDate} at ${data.preferredTime}</li>
  ${data.notes ? `<li>Note: ${data.notes}</li>` : ""}
</ul>`,
      }).catch(console.error);
    }

    return NextResponse.json({ success: true, id: String(booking._id) }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/bookings]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
