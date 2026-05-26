import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Zod schema for contact form data
const ContactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(10),
  hp: z.string().optional(),
});

// Rate limiting map: IP => { count, timestamp }
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();

// Function to get the client's IP address
function getClientIP(req: NextRequest): string | null {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  return req.ip ?? null;
}

// Rate limiting logic
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const oneHourAgo = now - 60 * 60 * 1000;

  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }

  const entry = rateLimitMap.get(ip)!;
  if (entry.timestamp < oneHourAgo) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }

  if (entry.count >= 3) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  const ip = getClientIP(req);

  if (!ip) {
    return NextResponse.json({ error: 'Hey, we couldn\'t determine your IP address. Please try again.' }, { status: 400 });
  }

  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Hey, you\'re sending too many requests. Please try again later.' }, { status: 429 });
  }

  const formData = await req.json();

  // Check if honeypot field is filled
  if (formData.hp) {
    return NextResponse.json({ ok: true });
  }

  const parseResult = ContactFormSchema.safeParse(formData);

  if (!parseResult.success) {
    return NextResponse.json({ error: `Hey, there were some issues with your submission: ${JSON.stringify(parseResult.error.issues)}` }, { status: 400 });
  }

  const { name, email, subject, message } = parseResult.data;

  console.log({ name, email, subject, message });

  return NextResponse.json({ ok: true, message: 'Hey, your message was sent successfully!' });
}
