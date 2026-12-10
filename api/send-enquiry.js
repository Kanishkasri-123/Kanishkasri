import { readJsonBody, sendJson } from './_utils.js';
import { sendEnquiryEmail } from './_mailer.js';

export default async function handler(req, res) {
    if (req.method === 'OPTIONS') {
        res.statusCode = 204;
        res.end();
        return;
    }

    if (req.method !== 'POST') {
        sendJson(res, 405, { error: 'Method not allowed' });
        return;
    }

    let body;
    try {
        body = await readJsonBody(req);
    } catch {
        sendJson(res, 400, { error: 'Invalid JSON request body' });
        return;
    }

    const { formType = 'Website Enquiry', subject, fields = {}, replyTo = '' } = body || {};

    try {
        const result = await sendEnquiryEmail({ formType, subject, fields, replyTo });
        sendJson(res, 200, {
            success: true,
            emailSent: result.sent,
            notice: result.reason,
        });
    } catch (err) {
        sendJson(res, 500, {
            success: false,
            error: err?.message || 'Failed to send email.',
        });
    }
}
