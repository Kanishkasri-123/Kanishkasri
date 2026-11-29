const RAZORPAY_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';

let scriptPromise = null;

/**
 * Dynamically loads Razorpay Checkout script once and resolves when window.Razorpay is ready.
 */
export function loadRazorpayScript() {
    if (typeof window === 'undefined') {
        return Promise.reject(new Error('Razorpay Checkout can only run in a browser.'));
    }

    if (window.Razorpay) {
        return Promise.resolve(true);
    }

    if (scriptPromise) {
        return scriptPromise;
    }

    scriptPromise = new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${RAZORPAY_SCRIPT_URL}"]`);
        if (existing) {
            existing.addEventListener('load', () => resolve(true), { once: true });
            existing.addEventListener('error', () => {
                scriptPromise = null;
                reject(new Error('Failed to load Razorpay Checkout. Check your internet connection.'));
            }, { once: true });
            return;
        }

        const script = document.createElement('script');
        script.src = RAZORPAY_SCRIPT_URL;
        script.async = true;
        script.onload = () => resolve(true);
        script.onerror = () => {
            scriptPromise = null;
            reject(new Error('Failed to load Razorpay Checkout. Check your internet connection.'));
        };
        document.body.appendChild(script);
    });

    return scriptPromise;
}

