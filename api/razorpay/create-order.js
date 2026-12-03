import { courses, ENROLLMENT_FEE_INR, SPIRITUAL_CONSULTATION } from '../../src/data/mockData.js';
import { getRazorpayCredentials, readJsonBody, sendJson } from '../_utils.js';

/**
 * Serverless endpoint to create a Razorpay order using server-trusted pricing.
 */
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

    const { courseId, serviceType, serviceTitle, customer = {} } = body;
    const isConsultation = serviceType === 'spiritual-consultation';
    const course = isConsultation ? null : courses.find((item) => Number(item.id) === Number(courseId));

    if (!isConsultation && !course) {
        sendJson(res, 404, { error: 'Selected course was not found.' });
        return;
    }

    const cleanServiceTitle = String(serviceTitle || '').trim();
    const itemTitle = isConsultation
        ? (cleanServiceTitle ? `Master Avinash — ${cleanServiceTitle}` : 'Master Avinash Spiritual Consultation')
        : course.title;
    const amountInr = isConsultation
        ? Number(SPIRITUAL_CONSULTATION.feeInr)
        : Number(course.priceInr ?? ENROLLMENT_FEE_INR);
    const amountInPaise = Math.round(amountInr * 100);
    const receipt = isConsultation
        ? `ksa_consult_${Date.now()}`.slice(0, 40)
        : `ksa_course_${course.id}_${Date.now()}`.slice(0, 40);

    const firstName = String(customer.firstName || customer.name || '').trim();
    const lastName = String(customer.lastName || '').trim();
    const email = String(customer.email || '').trim();
    const phone = String(customer.phone || '').trim();

    if (!firstName || !email || !phone) {
        sendJson(res, 400, { error: 'First name, email, and phone number are required.' });
        return;
    }

    let credentials;
    try {
        credentials = getRazorpayCredentials();
    } catch (err) {
        sendJson(res, 500, { error: err.message });
        return;
    }

    const authToken = Buffer.from(`${credentials.keyId}:${credentials.keySecret}`).toString('base64');

    try {
        const response = await fetch('https://api.razorpay.com/v1/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Basic ${authToken}`,
            },
            body: JSON.stringify({
                amount: amountInPaise,
                currency: 'INR',
                receipt,
                notes: {
                    serviceType: isConsultation ? 'spiritual-consultation' : 'it-course',
                    courseId: isConsultation ? 'consultation' : String(course.id),
                    courseTitle: itemTitle,
                    customerName: `${firstName} ${lastName}`.trim(),
                    customerEmail: email,
                    customerPhone: phone,
                },
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            const msg = data?.error?.description || 'Failed to create Razorpay order.';
            sendJson(res, response.status, { error: msg });
            return;
        }

        sendJson(res, 200, {
            success: true,
            orderId: data.id,
            amount: data.amount,
            amountInr,
            currency: data.currency,
            keyId: credentials.keyId,
            courseTitle: itemTitle,
        });
    } catch {
        sendJson(res, 502, { error: 'Unable to reach Razorpay order service. Please try again.' });
    }
}
