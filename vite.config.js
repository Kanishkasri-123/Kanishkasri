import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import createOrderHandler from './api/razorpay/create-order.js';
import verifyPaymentHandler from './api/razorpay/verify.js';
import sendEnquiryHandler from './api/send-enquiry.js';

function localRazorpayApiPlugin(env) {
    return {
        name: 'local-razorpay-api',
        configureServer(server) {
            if (env.RAZORPAY_KEY_ID) process.env.RAZORPAY_KEY_ID = env.RAZORPAY_KEY_ID;
            if (env.RAZORPAY_KEY_SECRET) process.env.RAZORPAY_KEY_SECRET = env.RAZORPAY_KEY_SECRET;
            if (env.VITE_RAZORPAY_KEY_ID) process.env.VITE_RAZORPAY_KEY_ID = env.VITE_RAZORPAY_KEY_ID;
            if (env.MAIL_USER) process.env.MAIL_USER = env.MAIL_USER;
            if (env.MAIL_PASS) process.env.MAIL_PASS = env.MAIL_PASS;
            if (env.NOTIFY_EMAIL) process.env.NOTIFY_EMAIL = env.NOTIFY_EMAIL;
            if (env.SMTP_HOST) process.env.SMTP_HOST = env.SMTP_HOST;
            if (env.SMTP_PORT) process.env.SMTP_PORT = env.SMTP_PORT;
            if (env.SMTP_SECURE) process.env.SMTP_SECURE = env.SMTP_SECURE;

            server.middlewares.use('/api/razorpay/create-order', (req, res, next) => {
                createOrderHandler(req, res).catch(next);
            });

            server.middlewares.use('/api/razorpay/verify', (req, res, next) => {
                verifyPaymentHandler(req, res).catch(next);
            });

            server.middlewares.use('/api/send-enquiry', (req, res, next) => {
                sendEnquiryHandler(req, res).catch(next);
            });
        },
    };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    return {
        plugins: [react(), localRazorpayApiPlugin(env)],
    };
});
