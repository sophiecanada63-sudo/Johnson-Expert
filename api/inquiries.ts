interface VercelRequest {
  method?: string;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (payload: unknown) => void;
}

interface InquiryBody {
  name?: string;
  email?: string;
  service?: string;
  details?: string;
}

const RECIPIENT_EMAILS = [
  'info.johnson.expert@gmail.com',
  'sophiecanada63@gmail.com',
  'jrotimi887@gmail.com',
];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  let parsedBody: InquiryBody = {};
  if (typeof req.body === 'string') {
    try {
      parsedBody = JSON.parse(req.body) as InquiryBody;
    } catch {
      res.status(400).json({ error: 'Invalid JSON payload.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    parsedBody = req.body as InquiryBody;
  }

  const name = typeof parsedBody.name === 'string' ? parsedBody.name.trim() : '';
  const email = typeof parsedBody.email === 'string' ? parsedBody.email.trim() : '';
  const service = typeof parsedBody.service === 'string' ? parsedBody.service.trim() : '';
  const details = typeof parsedBody.details === 'string' ? parsedBody.details.trim() : '';

  if (name.length < 2 || name.length > 120) {
    res.status(400).json({ error: 'Please enter your full name.' });
    return;
  }

  if (!isValidEmail(email) || email.length > 160) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  if (!service || service.length > 120) {
    res.status(400).json({ error: 'Please select the service you need.' });
    return;
  }

  if (details.length < 10 || details.length > 3000) {
    res.status(400).json({
      error: 'Please share a brief description of your project (at least 10 characters).',
    });
    return;
  }

  const inquiryId = `JR-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  let emailForwarded = false;
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Johnson Rotimi Agency <onboarding@resend.dev>',
          to: RECIPIENT_EMAILS,
          reply_to: email,
          subject: `New Project Inquiry [${inquiryId}] — ${service}`,
          text: [
            `Reference ID: ${inquiryId}`,
            `Name: ${name}`,
            `Client Email: ${email}`,
            `Service Required: ${service}`,
            `Submitted At: ${submittedAt}`,
            '',
            'Project Details:',
            details,
          ].join('\n'),
        }),
      });
      emailForwarded = resp.ok;
    } catch {
      emailForwarded = false;
    }
  }

  res.status(201).json({
    ok: true,
    inquiryId,
    submittedAt,
    emailForwarded,
    message: emailForwarded
      ? `Thank you, ${name}. Your inquiry has been sent directly to Johnson Rotimi's inbox.`
      : `Thank you, ${name}. Your inquiry has been logged—use the buttons below to send it straight to Johnson's WhatsApp or Email for immediate response.`,
  });
}
