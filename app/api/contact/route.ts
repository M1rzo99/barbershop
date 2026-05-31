import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendTelegram } from "@/lib/telegram";
import { sendEmail } from "@/lib/email";

const contactSchema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters"),
  email:   z.string().email("Enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

export async function POST(req: NextRequest) {
  try {
    const body   = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    const { name, email, message } = parsed.data;
    const ownerEmail = process.env.OWNER_EMAIL;
    const tgMessage  = `<b>New Contact Message</b>\n\nFrom: ${name} (${email})\n\n${message}`;

    sendTelegram(tgMessage).catch(console.error);

    if (ownerEmail) {
      sendEmail({
        to:      ownerEmail,
        subject: `Contact from ${name}`,
        html:    `<p><strong>From:</strong> ${name} (${email})</p><p>${message.replace(/\n/g, "<br>")}</p>`,
      }).catch(console.error);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[POST /api/contact]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
