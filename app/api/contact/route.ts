import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY ?? "placeholder");

export async function POST(request: Request) {
  try {
    const { name, phone, email, service, date, message } = await request.json();

    if (!name || !phone || !service || !date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: "LiC Nails Booking <booking@licnails.com>",
      to: ["lifeincolornailspa@gmail.com"],
      replyTo: email || undefined,
      subject: `New Booking Request — ${name} | ${service}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #fff; padding: 40px; border-radius: 12px;">
          <div style="text-align: center; margin-bottom: 32px;">
            <h1 style="color: #C9A96E; font-size: 24px; margin: 0;">New Booking Request</h1>
            <p style="color: #666; margin-top: 8px;">Life in Color Nails</p>
          </div>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #999; width: 40%;">Name</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #fff; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #999;">Phone</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #fff; font-weight: 600;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #999;">Email</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #fff; font-weight: 600;">${email || "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #999;">Service</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #C9A96E; font-weight: 600;">${service}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #999;">Preferred Date</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #222; color: #fff; font-weight: 600;">${date}</td>
            </tr>
            ${message ? `
            <tr>
              <td style="padding: 12px 0; color: #999; vertical-align: top;">Message</td>
              <td style="padding: 12px 0; color: #fff;">${message}</td>
            </tr>` : ""}
          </table>

          <div style="margin-top: 32px; padding: 20px; background: #111; border-radius: 8px; border-left: 3px solid #C9A96E;">
            <p style="color: #999; margin: 0; font-size: 14px;">
              💡 Hit <strong style="color: #C9A96E;">Reply</strong> to respond directly to this client${email ? ` at ${email}` : ""}.
              Or call them at <strong style="color: #fff;">${phone}</strong>.
            </p>
          </div>

          <p style="color: #444; font-size: 12px; text-align: center; margin-top: 32px;">
            Life in Color Nails · 4873 William Penn Hwy · Murrysville, PA 15668
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
