import { NextResponse } from "next/server";
import { saveContact, getContacts } from "@/lib/contact-storage";

type ContactBody = {
  name: string;
  email: string;
  company?: string;
  message: string;
};

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_COMPANY = 120;
const MAX_MESSAGE = 8000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactPayload(body: ContactBody): string | null {
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const message = String(body.message ?? "").trim();
  const company = body.company != null ? String(body.company).trim() : "";

  if (!name || !email || !message) {
    return "Name, email, and message are required.";
  }
  if (name.length > MAX_NAME || email.length > MAX_EMAIL || message.length > MAX_MESSAGE) {
    return "One or more fields exceed the maximum length.";
  }
  if (company.length > MAX_COMPANY) {
    return "Company exceeds the maximum length.";
  }
  if (!EMAIL_RE.test(email)) {
    return "Please enter a valid email address.";
  }
  return null;
}

export async function POST(request: Request) {
  if (process.env.VERCEL === "1" && !process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      {
        error:
          "Contact form storage is not configured. Please email us directly or try again later.",
      },
      { status: 503 }
    );
  }

  try {
    let body: ContactBody;
    try {
      body = (await request.json()) as ContactBody;
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const invalid = validateContactPayload(body);
    if (invalid) {
      return NextResponse.json({ error: invalid }, { status: 400 });
    }

    const name = String(body.name).trim();
    const email = String(body.email).trim().toLowerCase();
    const message = String(body.message).trim();
    const companyRaw = body.company != null ? String(body.company).trim() : "";

    const id = crypto.randomUUID();
    const timestamp = new Date().toISOString();
    const doc = {
      id,
      name,
      email,
      company: companyRaw ? companyRaw : undefined,
      message,
      createdAt: timestamp,
    };

    await saveContact(doc);

    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error("Contact save error:", err);
    return NextResponse.json(
      { error: "Failed to save your message. Please try again or email us directly." },
      { status: 500 }
    );
  }
}

/**
 * GET: list saved contacts (Lowdb only). Protected in production.
 * In production, set CONTACT_API_SECRET and send it in the request:
 *   Authorization: Bearer <CONTACT_API_SECRET>
 *   or header: x-contact-secret: <CONTACT_API_SECRET>
 */
export async function GET(request: Request) {
  const isProd = process.env.NODE_ENV === "production";
  const secret = process.env.CONTACT_API_SECRET;

  if (isProd) {
    if (!secret) {
      return NextResponse.json({ error: "Contact list not available." }, { status: 404 });
    }
    const authHeader = request.headers.get("authorization");
    const headerSecret = request.headers.get("x-contact-secret");
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : headerSecret;
    if (token !== secret) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
  }

  try {
    const contacts = await getContacts();
    return NextResponse.json({ contacts, count: contacts.length });
  } catch (err) {
    console.error("Contact list error:", err);
    return NextResponse.json({ error: "Failed to load contacts." }, { status: 500 });
  }
}
