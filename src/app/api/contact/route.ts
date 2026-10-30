import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contact";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { sendContactNotification } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    // 1. IP extraction for Rate Limiting
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

    const { allowed, remaining } = checkRateLimit(ip);
    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Rate limit exceeded. Please wait a few minutes before submitting another inquiry.",
        },
        { status: 429 }
      );
    }

    // 2. Parse and validate request body
    const body = await req.json();
    const parseResult = contactSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // 3. Dispatch Notification via Email Service
    const emailResult = await sendContactNotification(parseResult.data, ip);

    if (!emailResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Unable to process email delivery at this time. Please reach out directly at saikrishnaennam@gmail.com.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your message was successfully delivered. Thank you for reaching out!",
        remainingRateLimit: remaining,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Contact API handler error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error. Please try again or email directly.",
      },
      { status: 500 }
    );
  }
}
