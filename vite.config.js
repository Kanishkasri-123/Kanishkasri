import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import createOrderHandler from './api/razorpay/create-order.js';
import verifyPaymentHandler from './api/razorpay/verify.js';

function localRazorpayApiPlugin(env) {
    return {
        name: 'local-razorpay-api',
        configureServer(server) {
            if (env.RAZORPAY_KEY_ID) process.env.RAZORPAY_KEY_ID = env.RAZORPAY_KEY_ID;
            if (env.RAZORPAY_KEY_SECRET) process.env.RAZORPAY_KEY_SECRET = env.RAZORPAY_KEY_SECRET;
            if (env.VITE_RAZORPAY_KEY_ID) process.env.VITE_RAZORPAY_KEY_ID = env.VITE_RAZORPAY_KEY_ID;

            server.middlewares.use('/api/razorpay/create-order', (req, res, next) => {
                createOrderHandler(req, res).catch(next);
            });

            server.middlewares.use('/api/razorpay/verify', (req, res, next) => {
                verifyPaymentHandler(req, res).catch(next);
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
