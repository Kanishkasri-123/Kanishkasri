import nodemailer from 'nodemailer';

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function createTransporter() {
    const user = process.env.MAIL_USER || process.env.SMTP_USER || '';
    const pass = process.env.MAIL_PASS || process.env.SMTP_PASS || '';

    if (!user || !pass) {
        return null;
    }

    if (process.env.SMTP_HOST) {
        return nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === 'true',
            auth: { user, pass },
        });
    }

    return nodemailer.createTransport({
        service: 'gmail',
        auth: { user, pass },
    });
}

/**
 * Sends enrollment payment confirmation emails via Nodemailer:
 * 1) Admin notification with full learner & payment metadata
 * 2) Learner payment receipt (when customer.email is provided)
 */
export async function sendEnrollmentEmails({
    orderId,
    paymentId,
    course,
    amountInr,
    customer = {},
}) {
    const transporter = createTransporter();
    if (!transporter) {
        return { sent: false, reason: 'MAIL_USER / MAIL_PASS not configured' };
    }

    const senderEmail = process.env.MAIL_USER || process.env.SMTP_USER;
    const adminRecipient = process.env.NOTIFY_EMAIL || 'kanishkasri1111@gmail.com';

    const fullName =
        String(customer.name || `${customer.firstName || ''} ${customer.lastName || ''}`).trim() ||
        'Learner';
    const email = String(customer.email || '').trim();
    const phone = String(customer.phone || '').trim();
    const city = String(customer.city || '').trim() || 'Not specified';
    const qualification = String(customer.qualification || '').trim() || 'Not specified';
    const experience = String(customer.experience || '').trim() || 'Not specified';
    const batchMode = String(customer.batchMode || '').trim() || 'Not specified';
    const notes = String(customer.notes || '').trim() || '—';

    const courseTitle = course?.title || 'IT Course Enrollment';
    const courseDuration = course?.duration || 'Standard Cohort';
    const formattedAmount = Number(amountInr || 0).toLocaleString('en-IN');
    const paidAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const adminHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; background: #ffffff;">
      <div style="background: #0f172a; padding: 24px 28px; color: #ffffff;">
        <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #38bdf8; font-weight: 700;">Razorpay Payment Verified</p>
        <h1 style="margin: 0; font-size: 20px;">New Course Enrollment — ₹${escapeHtml(formattedAmount)}</h1>
        <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">${escapeHtml(courseTitle)} (${escapeHtml(courseDuration)})</p>
      </div>

      <div style="padding: 24px 28px; background: #f8fafc;">
        <h3 style="margin: 0 0 12px; font-size: 13px; text-transform: uppercase; color: #475569; letter-spacing: 0.8px;">Payment Details</h3>
        <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px;">
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; width: 170px; border-bottom: 1px solid #f1f5f9;">Course</td><td style="padding: 10px 14px; font-weight: 700; color: #1d4ed8; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(courseTitle)}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Amount Paid</td><td style="padding: 10px 14px; font-weight: 700; color: #047857; font-size: 14px; border-bottom: 1px solid #f1f5f9;">₹${escapeHtml(formattedAmount)} INR</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Razorpay Payment ID</td><td style="padding: 10px 14px; font-family: monospace; color: #0f172a; font-size: 12px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(paymentId)}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Razorpay Order ID</td><td style="padding: 10px 14px; font-family: monospace; color: #475569; font-size: 12px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(orderId)}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px;">Paid At (IST)</td><td style="padding: 10px 14px; color: #334155; font-size: 13px;">${escapeHtml(paidAt)}</td></tr>
        </table>

        <h3 style="margin: 22px 0 12px; font-size: 13px; text-transform: uppercase; color: #475569; letter-spacing: 0.8px;">Learner Profile</h3>
        <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px;">
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; width: 170px; border-bottom: 1px solid #f1f5f9;">Full Name</td><td style="padding: 10px 14px; font-weight: 600; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Email</td><td style="padding: 10px 14px; font-weight: 600; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(email || 'Not provided')}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Mobile</td><td style="padding: 10px 14px; font-weight: 600; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">+91 ${escapeHtml(phone || 'Not provided')}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">City / Location</td><td style="padding: 10px 14px; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(city)}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Qualification / Role</td><td style="padding: 10px 14px; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(qualification)}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Experience Level</td><td style="padding: 10px 14px; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(experience)}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Preferred Batch</td><td style="padding: 10px 14px; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(batchMode)}</td></tr>
          <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; vertical-align: top;">Goals / Notes</td><td style="padding: 10px 14px; color: #334155; font-size: 13px;">${escapeHtml(notes)}</td></tr>
        </table>
      </div>

      <div style="padding: 16px 28px; background: #ffffff; border-top: 1px solid #e2e8f0; text-align: center; font-size: 12px; color: #94a3b8;">
        Automated Enrollment Notification • Sri Kanishka Associates
      </div>
    </div>
    `;

    const jobs = [
        transporter.sendMail({
            from: `"Sri Kanishka Payments" <${senderEmail}>`,
            to: adminRecipient,
            ...(email ? { replyTo: email } : {}),
            subject: `Payment Confirmed: ${courseTitle} (₹${formattedAmount}) — ${fullName}`,
            html: adminHtml,
        }),
    ];

    if (email && email.includes('@')) {
        const learnerHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; background: #ffffff;">
          <div style="background: linear-gradient(135deg, #0f172a, #1d4ed8); padding: 24px 28px; color: #ffffff;">
            <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #93c5fd; font-weight: 700;">Sri Kanishka Associates</p>
            <h1 style="margin: 0; font-size: 20px;">Enrollment Confirmed!</h1>
            <p style="margin: 6px 0 0; font-size: 13px; color: #dbeafe;">Thank you, ${escapeHtml(fullName)}. Your course registration is verified.</p>
          </div>

          <div style="padding: 24px 28px; background: #f8fafc;">
            <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px;">
              <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; width: 160px; border-bottom: 1px solid #f1f5f9;">Course</td><td style="padding: 10px 14px; font-weight: 700; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(courseTitle)}</td></tr>
              <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Duration</td><td style="padding: 10px 14px; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(courseDuration)}</td></tr>
              <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Preferred Batch</td><td style="padding: 10px 14px; color: #0f172a; font-size: 13px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(batchMode)}</td></tr>
              <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Amount Paid</td><td style="padding: 10px 14px; font-weight: 700; color: #047857; font-size: 14px; border-bottom: 1px solid #f1f5f9;">₹${escapeHtml(formattedAmount)} INR</td></tr>
              <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px; border-bottom: 1px solid #f1f5f9;">Payment ID</td><td style="padding: 10px 14px; font-family: monospace; color: #0f172a; font-size: 12px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(paymentId)}</td></tr>
              <tr><td style="padding: 10px 14px; color: #64748b; font-size: 13px;">Order ID</td><td style="padding: 10px 14px; font-family: monospace; color: #475569; font-size: 12px;">${escapeHtml(orderId)}</td></tr>
            </table>
            <p style="margin: 16px 0 0; font-size: 13px; color: #475569; line-height: 1.5;">
              Our admissions mentor will contact you on <strong>+91 ${escapeHtml(phone)}</strong> with your batch schedule and onboarding details. For assistance, call <strong>+91 9441809692</strong>.
            </p>
          </div>
        </div>
        `;

        jobs.push(
            transporter.sendMail({
                from: `"Sri Kanishka Associates" <${senderEmail}>`,
                to: email,
                subject: `Enrollment Receipt: ${courseTitle} — Sri Kanishka Associates`,
                html: learnerHtml,
            })
        );
    }

    await Promise.all(jobs);
    return { sent: true, reason: null };
}

/**
 * Sends any website form submission (Contact, Vedic Havan, Counselling, Service Enquiry)
 * to the admin inbox (kanishkasri1111@gmail.com).
 */
export async function sendEnquiryEmail({ formType = 'Website Enquiry', subject, fields = {}, replyTo = '' }) {
    const transporter = createTransporter();
    if (!transporter) {
        return { sent: false, reason: 'MAIL_USER / MAIL_PASS not configured' };
    }

    const senderEmail = process.env.MAIL_USER || process.env.SMTP_USER;
    const adminRecipient = process.env.NOTIFY_EMAIL || 'kanishkasri1111@gmail.com';
    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const rowsHtml = Object.entries(fields)
        .filter(([, val]) => val !== undefined && val !== null && String(val).trim() !== '')
        .map(([key, val]) => `
            <tr>
                <td style="padding: 10px 14px; color: #64748b; font-size: 13px; width: 170px; border-bottom: 1px solid #f1f5f9; text-transform: capitalize;">${escapeHtml(key.replace(/([A-Z])/g, ' $1'))}</td>
                <td style="padding: 10px 14px; color: #0f172a; font-size: 13px; font-weight: 500; border-bottom: 1px solid #f1f5f9;">${escapeHtml(String(val))}</td>
            </tr>
        `)
        .join('');

    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; background: #ffffff;">
      <div style="background: #0f172a; padding: 22px 28px; color: #ffffff;">
        <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #fbbf24; font-weight: 700;">Sri Kanishka Associates</p>
        <h1 style="margin: 0; font-size: 20px;">${escapeHtml(formType)}</h1>
        <p style="margin: 6px 0 0; font-size: 12px; color: #cbd5e1;">Submitted at ${escapeHtml(submittedAt)} IST</p>
      </div>
      <div style="padding: 24px 28px; background: #f8fafc;">
        <table style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px;">
          ${rowsHtml}
        </table>
      </div>
      <div style="padding: 14px 28px; background: #ffffff; border-top: 1px solid #e2e8f0; text-align: center; font-size: 12px; color: #94a3b8;">
        Automated Form Notification • Sri Kanishka Associates
      </div>
    </div>
    `;

    await transporter.sendMail({
        from: `"Sri Kanishka Website" <${senderEmail}>`,
        to: adminRecipient,
        ...(replyTo && String(replyTo).includes('@') ? { replyTo: String(replyTo).trim() } : {}),
        subject: subject || `[${formType}] New Submission — Sri Kanishka Associates`,
        html,
    });

    return { sent: true, reason: null };
}
