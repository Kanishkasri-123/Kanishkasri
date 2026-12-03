import crypto from 'node:crypto';
import { courses, ENROLLMENT_FEE_INR } from '../../src/data/mockData.js';
import { getRazorpayCredentials, readJsonBody, sendJson } from '../_utils.js';
import { sendEnrollmentEmails } from '../_mailer.js';

/**
 * Serverless endpoint to verify Razorpay payment signature using HMAC-SHA256.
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

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, courseId, customer = {} } = body;

    if (
        typeof razorpay_order_id !== 'string' || !razorpay_order_id ||
        typeof razorpay_payment_id !== 'string' || !razorpay_payment_id ||
        typeof razorpay_signature !== 'string' || !razorpay_signature
    ) {
        sendJson(res, 400, { error: 'Missing required Razorpay payment verification fields.' });
        return;
    }

    let credentials;
    try {
        credentials = getRazorpayCredentials();
    } catch (err) {
        sendJson(res, 500, { error: err.message });
        return;
    }

    const expectedSignature = crypto
        .createHmac('sha256', credentials.keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

    const expectedBuffer = Buffer.from(expectedSignature, 'utf8');
    const receivedBuffer = Buffer.from(razorpay_signature, 'utf8');
    const isValid =
        expectedBuffer.length === receivedBuffer.length &&
        crypto.timingSafeEqual(expectedBuffer, receivedBuffer);

    if (!isValid) {
        sendJson(res, 400, { verified: false, error: 'Payment signature verification failed.' });
        return;
    }

    const course = courses.find((item) => Number(item.id) === Number(courseId));
    const amountInr = Number(course?.priceInr ?? ENROLLMENT_FEE_INR);

    let mailResult = { sent: false, reason: null };
    try {
        mailResult = await sendEnrollmentEmails({
            orderId: razorpay_order_id,
            paymentId: razorpay_payment_id,
            course,
            amountInr,
            customer,
        });
    } catch (err) {
        mailResult = { sent: false, reason: err?.message || 'Email delivery failed' };
    }

    sendJson(res, 200, {
        success: true,
        verified: true,
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        amountInr,
        courseTitle: course?.title || 'IT Course Enrollment',
        emailSent: mailResult.sent,
        emailNotice: mailResult.reason,
    });
}
