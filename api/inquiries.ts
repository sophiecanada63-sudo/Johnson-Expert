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

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function handler(req: VercelRequest, res: VercelResponse) {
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

  res.status(201).json({
    ok: true,
    inquiryId,
    submittedAt: new Date().toISOString(),
    message: `Thank you, ${name}. Your inquiry has been received for Johnson Rotimi.`,
  });
}
