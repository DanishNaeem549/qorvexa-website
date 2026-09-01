import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resendApiKey = process.env.RESEND_API_KEY;
const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
const resend = resendApiKey ? new Resend(resendApiKey) : null;

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
}

function validateInput(data: ContactFormData): { valid: boolean; error?: string } {
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    return { valid: false, error: 'Name is required' };
  }

  if (!data.email || typeof data.email !== 'string') {
    return { valid: false, error: 'Email is required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return { valid: false, error: 'Invalid email format' };
  }

  if (!data.service || typeof data.service !== 'string' || data.service.trim().length === 0) {
    return { valid: false, error: 'Service type is required' };
  }

  if (!data.message || typeof data.message !== 'string' || data.message.trim().length === 0) {
    return { valid: false, error: 'Message is required' };
  }

  if (data.name.length > 100 || data.message.length > 5000) {
    return { valid: false, error: 'Input too long' };
  }

  const messageUrls = (data.message.match(/https?:\/\/|www\./gi) || []).length;
  if (messageUrls > 3) {
    return { valid: false, error: 'Please remove excessive links from your message.' };
  }

  return { valid: true };
}

export async function POST(request: NextRequest) {
  try {
    if (!resendApiKey || !resend) {
      return NextResponse.json(
        { error: 'Email service is not configured yet. Please add RESEND_API_KEY.' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { name, email, phone, service, message } = body as ContactFormData;

    const validation = validateInput({ name, email, phone, service, message });
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const sanitizedName = String(name).trim().substring(0, 100);
    const sanitizedEmail = String(email).trim();
    const sanitizedPhone = String(phone || '').trim().substring(0, 20) || 'N/A';
    const sanitizedService = String(service).trim().substring(0, 100);
    const sanitizedMessage = String(message).trim().substring(0, 5000);

    const emailContent = `
New Website Inquiry from ${sanitizedName}

---

Customer Information:
Name: ${sanitizedName}
Email: ${sanitizedEmail}
Phone: ${sanitizedPhone}
Service/Project Type: ${sanitizedService}

---

Message:
${sanitizedMessage}

---

Reply to this email to respond directly to the customer.
    `.trim();

    const response = await resend.emails.send({
      from: fromEmail,
      to: 'danishnaeem323@gmail.com',
      replyTo: sanitizedEmail,
      subject: `New Website Inquiry from ${sanitizedName}`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0f1d35;">New Website Inquiry</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #0f1d35; margin-top: 0;">Customer Information:</h3>
            <p><strong>Name:</strong> ${sanitizedName}</p>
            <p><strong>Email:</strong> ${sanitizedEmail}</p>
            <p><strong>Phone:</strong> ${sanitizedPhone}</p>
            <p><strong>Service/Project Type:</strong> ${sanitizedService}</p>
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #0f1d35;">Message:</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${sanitizedMessage}</p>
          </div>

          <div style="border-top: 1px solid #ddd; padding-top: 20px; margin-top: 20px; font-size: 12px; color: #666;">
            <p>Reply to this email to respond directly to the customer.</p>
            <p>This email was sent from Qorvexa Technologies website contact form.</p>
          </div>
        </div>
      `,
    });

    if (response.error) {
      console.error('Resend API error:', response.error);
      return NextResponse.json(
        { error: 'Failed to send email. Please try again later.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
      id: response.data?.id,
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
