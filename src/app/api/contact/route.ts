import { Resend } from 'resend';
import { NextResponse } from 'next/server';
// Resend client is instantiated in POST handler to avoid build-time errors when RESEND_API_KEY is unset
/** Escape HTML special characters to prevent injection in email body */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Bots submitted this form within 1-3 seconds of opening it.
const MIN_FILL_MS = 4000;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, destination, message, website, elapsedMs } = body;

    // Spam checks: a filled trap field, or a form sent faster than a person can type.
    // Answer with a visible error so a real visitor is never dropped silently.
    if (website || !(elapsedMs >= MIN_FILL_MS)) {
      console.warn('Contact form rejected as spam', { trap: Boolean(website), elapsedMs });
      return NextResponse.json(
        { error: 'We could not send that. Please wait a few seconds and try again, or message us on WhatsApp.' },
        { status: 400 }
      );
    }

    // Basic validation
    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not set');
      return NextResponse.json(
        { error: 'Email service configuration missing' },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const safeName = `${escapeHtml(firstName)} ${escapeHtml(lastName)}`;
    const safeEmail = escapeHtml(email);
    const safeDestination = destination ? escapeHtml(destination) : 'Not provided';
    const safeMessage = escapeHtml(message);

    const { data, error } = await resend.emails.send({
      from: 'Tarragon Leisure Website <noreply@tarragonleisure.com>',
      to: 'info@tarragonleisure.com',
      replyTo: email,
      subject: `New Enquiry from ${safeName}`,
      html: `
        <h2>New Contact Form Enquiry</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Desired Destination:</strong> ${safeDestination}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });

    if (error) {
      console.error("Resend send error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });

  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
