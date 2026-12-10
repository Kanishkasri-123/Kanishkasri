import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2, CheckCircle, ShieldCheck, ArrowRight, User, CreditCard, FileText, Lock, Mail, Phone, Clock, BookOpen, Calendar, Download, Copy } from 'lucide-react';
import { useUI } from '../context/useUI';
import api from '../api/client';
import { courses, ENROLLMENT_FEE_INR, SPIRITUAL_CONSULTATION } from '../data/mockData';
import { loadRazorpayScript } from '../utils/razorpay';

const getDobBounds = () => {
    const now = new Date();
    const maxD = new Date(now.getFullYear() - 18, now.getMonth(), now.getDate());
    const minD = new Date(now.getFullYear() - 60, now.getMonth(), now.getDate());
    return {
        dobMax: maxD.toISOString().split('T')[0],
        dobMin: minD.toISOString().split('T')[0],
    };
};

const { dobMax, dobMin } = getDobBounds();
const todayIso = new Date().toISOString().split('T')[0];

const parseUserName = (fullName = '') => {
    const parts = fullName.trim().split(/\s+/).filter(Boolean);
    return {
        firstName: parts[0] || '',
        lastName: parts.slice(1).join(' '),
    };
};

const ServiceModalContent = () => {
    const {
        serviceModal,
        closeServiceModal,
        setMatrimonyProfile,
        matrimonyProfile,
        matrimonyLoginUser,
        showToast,
        user,
    } = useUI();

    const nameParts = parseUserName(user?.name || '');

    const [status, setStatus] = useState('idle'); // idle | loading | payment_loading | biodata_loading | done
    const [error, setError] = useState('');
    const [isMatLoginMode, setIsMatLoginMode] = useState(Boolean(serviceModal.isLoginMode));
    const [matStep, setMatStep] = useState(1); // 1 = basic, 2 = payment, 3 = biodata
    const [paymentReceipt, setPaymentReceipt] = useState(null);

    const [profilePhoto, setProfilePhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);

    // ── Step 1: Basic fields ──────────────────────────────────────────
    const [basicData, setBasicData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        gender: 'Male',
        dob: '',
    });

    // ── Step 3: Bio data fields ───────────────────────────────────────
    const [bioData, setBioData] = useState({
        profileFor: 'Myself',
        maritalStatus: 'Never Married',
        religion: 'Hindu',
        caste: '',
        motherTongue: '',
        education: '',
        profession: '',
        annualIncome: '',
        height: '',
        city: '',
        state: '',
        about: '',
    });

    // Non-matrimony enquiry form
    const [otherForm, setOtherForm] = useState({
        firstName: nameParts.firstName,
        lastName: nameParts.lastName,
        email: user?.email || '',
        phone: '',
        preferredCourse: serviceModal.payload?.courseTitle || courses[0]?.title || 'Full Stack Development',
        budget: '',
        timeline: '',
        message: '',
        country: '',
        preferredDate: '',
        preferredTime: '',
    });

    const isSpiritualCheckout = serviceModal.type === 'meditation-checkout';
    const isItCheckout = serviceModal.type === 'it-checkout';
    const isRazorpayCheckout = isItCheckout || isSpiritualCheckout;

    // Razorpay Checkout form (IT Courses & Master Avinash Spiritual Consultation)
    const [checkoutForm, setCheckoutForm] = useState({
        firstName: nameParts.firstName,
        lastName: nameParts.lastName,
        email: user?.email || '',
        phone: '',
        city: '',
        qualification: '',
        experience: isSpiritualCheckout ? 'First-Time Consultation' : 'Student / Fresher',
        batchMode: isSpiritualCheckout ? 'Online (WhatsApp / Zoom / Google Meet)' : 'Weekday Morning (IST)',
        preferredDate: '',
        notes: '',
        courseId: serviceModal.payload?.courseId ?? courses[0]?.id ?? 1,
        serviceTitle: serviceModal.payload?.serviceTitle || SPIRITUAL_CONSULTATION.services[0],
    });

    const isMatrimony = serviceModal.type === 'marriage';
    const selectedCourse = courses.find((c) => String(c.id) === String(checkoutForm.courseId)) || courses[0];
    const amountInr = isSpiritualCheckout
        ? SPIRITUAL_CONSULTATION.feeInr
        : (selectedCourse?.priceInr ?? serviceModal.payload?.amountInr ?? ENROLLMENT_FEE_INR);
    const activeItemTitle = isSpiritualCheckout
        ? `Master Avinash — ${checkoutForm.serviceTitle}`
        : selectedCourse?.title;

    const handleBasicChange = (e) => {
        const { name, value } = e.target;
        if (name === 'phone') {
            setBasicData((p) => ({ ...p, phone: value.replace(/\D/g, '').slice(0, 10) }));
            return;
        }
        if (name === 'firstName' || name === 'lastName') {
            if (!/^[a-zA-Z\s]*$/.test(value)) return;
        }
        setBasicData((p) => ({ ...p, [name]: value }));
    };

    const handleBioChange = (e) => {
        const { name, value } = e.target;
        setBioData((p) => ({ ...p, [name]: value }));
    };

    const handleOtherChange = (e) => {
        const { name, value } = e.target;
        if (name === 'phone') {
            setOtherForm((p) => ({ ...p, phone: value.replace(/\D/g, '').slice(0, 10) }));
            return;
        }
        setOtherForm((p) => ({ ...p, [name]: value }));
    };

    const handleCheckoutChange = (e) => {
        const { name, value } = e.target;
        if (name === 'phone') {
            setCheckoutForm((p) => ({ ...p, phone: value.replace(/\D/g, '').slice(0, 10) }));
            return;
        }
        setCheckoutForm((p) => ({ ...p, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 50 * 1024 * 1024) {
                setError('File too large! Max 50MB.');
                return;
            }
            setProfilePhoto(file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    // ── STEP 1: Register basic ────────────────────────────────────────
    const handleBasicSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setError('');
        try {
            if (isMatLoginMode) {
                const res = await api.post('/matrimony/login', {
                    email: basicData.email,
                    password: basicData.password,
                });
                const data = res.data;
                if (data.success) {
                    matrimonyLoginUser(data.data.profile, data.data.token);

                    if (data.data.profile.paymentStatus === 'paid') {
                        if (data.data.profile.profileData && data.data.profile.profileData.profession) {
                            showToast('Logged in successfully!', 'success');
                            closeServiceModal();
                        } else {
                            setMatStep(3);
                        }
                    } else {
                        setMatStep(2);
                    }
                    setStatus('idle');
                } else {
                    setError(data.message || 'Login failed');
                    setStatus('idle');
                }
                return;
            }

            const fd = new FormData();
            Object.keys(basicData).forEach((k) => fd.append(k, basicData[k]));
            if (profilePhoto) fd.append('profilePhoto', profilePhoto);

            const res = await api.post('/matrimony/register', fd);
            const data = res.data;

            if (data.success) {
                matrimonyLoginUser(data.data.profile, data.data.token);
                setMatStep(2);
                setStatus('idle');
            } else {
                setError(data.message || 'Registration failed');
                setStatus('idle');
            }
        } catch {
            setError('Could not connect to server.');
            setStatus('idle');
        }
    };

    // ── STEP 2: Payment ───────────────────────────────────────────────
    const handlePayment = async () => {
        setStatus('payment_loading');
        setError('');
        const matToken = sessionStorage.getItem('matToken');
        try {
            const res = await api.post(`/matrimony/${matrimonyProfile.id}/pay`, { simulateSuccess: true }, {
                headers: { Authorization: `Bearer ${matToken}` },
            });
            const data = res.data;
            if (data.success) {
                setMatrimonyProfile(data.data.profile);
                setMatStep(3);
                setStatus('idle');
            } else {
                setError(data.message || 'Payment failed.');
                setStatus('idle');
            }
        } catch {
            setError('Payment error. Please try again.');
            setStatus('idle');
        }
    };

    // ── STEP 3: Save bio data ────────────────────────────────────────
    const handleBioSubmit = async (e) => {
        e.preventDefault();
        setStatus('biodata_loading');
        setError('');
        const matToken = sessionStorage.getItem('matToken');
        try {
            const res = await api.put('/matrimony/me', bioData, {
                headers: { Authorization: `Bearer ${matToken}` },
            });
            const data = res.data;
            if (data.success) {
                setMatrimonyProfile(data.data.profile);
                setStatus('done');
            } else {
                setError(data.message || 'Failed to save bio data.');
                setStatus('idle');
            }
        } catch {
            setError('Could not connect to server.');
            setStatus('idle');
        }
    };

    // ── IT Course Razorpay Checkout ──────────────────────────────────
    const handleRazorpayCheckout = async (e) => {
        e.preventDefault();
        setError('');

        if (checkoutForm.phone.length !== 10) {
            setError('Please enter a valid 10-digit mobile number.');
            return;
        }

        const fullName = `${checkoutForm.firstName} ${checkoutForm.lastName}`.trim();
        setStatus('payment_loading');

        try {
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
                setError('Could not load Razorpay Checkout. Check your internet connection or disable ad blockers.');
                setStatus('idle');
                return;
            }

            const orderRes = await fetch('/api/razorpay/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...(isSpiritualCheckout
                        ? { serviceType: 'spiritual-consultation', serviceTitle: checkoutForm.serviceTitle }
                        : { courseId: selectedCourse.id }),
                    customer: {
                        firstName: checkoutForm.firstName.trim(),
                        lastName: checkoutForm.lastName.trim(),
                        name: fullName,
                        email: checkoutForm.email.trim(),
                        phone: checkoutForm.phone,
                        city: checkoutForm.city.trim(),
                        qualification: checkoutForm.qualification.trim(),
                        experience: checkoutForm.experience,
                        batchMode: checkoutForm.batchMode,
                        preferredDate: checkoutForm.preferredDate,
                    },
                }),
            });

            const orderData = await orderRes.json().catch(() => ({}));
            if (!orderRes.ok || (!orderData.success && !orderData.orderId)) {
                setError(orderData.error || orderData.message || 'Unable to start Razorpay checkout right now.');
                setStatus('idle');
                return;
            }

            const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID || orderData.keyId;
            if (!keyId) {
                setError('Razorpay key configuration is missing.');
                setStatus('idle');
                return;
            }

            const rzp = new window.Razorpay({
                key: keyId,
                amount: orderData.amount,
                currency: orderData.currency || 'INR',
                name: 'Sri Kanishka Associates',
                description: isSpiritualCheckout
                    ? `Consultation: ${orderData.courseTitle || activeItemTitle}`
                    : `Course Enrollment: ${orderData.courseTitle || selectedCourse.title}`,
                order_id: orderData.orderId,
                prefill: {
                    name: fullName,
                    email: checkoutForm.email.trim(),
                    contact: checkoutForm.phone,
                },
                notes: {
                    serviceType: isSpiritualCheckout ? 'spiritual-consultation' : 'it-course',
                    courseId: isSpiritualCheckout ? 'consultation' : String(selectedCourse.id),
                    courseTitle: activeItemTitle,
                },
                theme: { color: isSpiritualCheckout ? '#d97706' : '#2563eb' },
                modal: {
                    ondismiss: () => {
                        setStatus('idle');
                    },
                },
                handler: async (response) => {
                    setStatus('loading');
                    setError('');
                    try {
                        const verifyRes = await fetch('/api/razorpay/verify', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                                ...(isSpiritualCheckout
                                    ? { serviceType: 'spiritual-consultation', serviceTitle: checkoutForm.serviceTitle }
                                    : { courseId: selectedCourse.id }),
                                customer: {
                                    firstName: checkoutForm.firstName.trim(),
                                    lastName: checkoutForm.lastName.trim(),
                                    name: fullName,
                                    email: checkoutForm.email.trim(),
                                    phone: checkoutForm.phone,
                                    city: checkoutForm.city.trim(),
                                    qualification: checkoutForm.qualification.trim(),
                                    experience: checkoutForm.experience,
                                    batchMode: checkoutForm.batchMode,
                                    preferredDate: checkoutForm.preferredDate,
                                    notes: checkoutForm.notes.trim(),
                                },
                            }),
                        });
                        const verifyData = await verifyRes.json().catch(() => ({}));
                        if (!verifyRes.ok || (!verifyData.success && !verifyData.verified)) {
                            setError(verifyData.error || verifyData.message || 'Payment verification failed. Contact support with your Payment ID.');
                            setStatus('idle');
                            return;
                        }

                        // Best-effort sync to Express backend for IT course enquiries
                        if (isItCheckout) {
                            try {
                                await api.post('/it-training/enquiry', {
                                    name: fullName,
                                    firstName: checkoutForm.firstName.trim(),
                                    lastName: checkoutForm.lastName.trim(),
                                    email: checkoutForm.email.trim(),
                                    phone: checkoutForm.phone,
                                    course: selectedCourse.title,
                                    preferredCourse: `${selectedCourse.title} [Paid ₹${verifyData.amountInr ?? amountInr} | ${response.razorpay_payment_id}]`,
                                    experience: checkoutForm.experience,
                                    message: `City: ${checkoutForm.city.trim() || 'N/A'} | Role: ${checkoutForm.qualification.trim() || 'N/A'} | Batch: ${checkoutForm.batchMode} | Notes: ${checkoutForm.notes.trim() || 'None'}`,
                                    serviceType: 'it',
                                });
                            } catch {
                                // Payment is verified independently via Razorpay API
                            }
                        }

                        setPaymentReceipt({
                            paymentId: verifyData.paymentId || response.razorpay_payment_id,
                            orderId: verifyData.orderId || response.razorpay_order_id,
                            amountInr: verifyData.amountInr ?? amountInr,
                            courseTitle: verifyData.courseTitle || activeItemTitle,
                            customerName: fullName,
                            batchMode: checkoutForm.batchMode,
                            preferredDate: checkoutForm.preferredDate,
                            emailSent: Boolean(verifyData.emailSent),
                            paidAt: new Date().toLocaleString('en-IN'),
                        });
                        showToast(
                            isSpiritualCheckout
                                ? 'Consultation payment verified! Confirmation sent.'
                                : 'Enrollment payment verified successfully!',
                            'success'
                        );
                        setStatus('done');
                    } catch {
                        setError('Could not verify payment with server. Please keep your Payment ID safe and contact support.');
                        setStatus('idle');
                    }
                },
            });

            rzp.on('payment.failed', (failEvent) => {
                const reason = failEvent?.error?.description || failEvent?.error?.reason || 'Payment failed. Please try again.';
                setError(reason);
                setStatus('idle');
            });

            rzp.open();
        } catch {
            setError('Could not connect to payment service. Please try again.');
            setStatus('idle');
        }
    };

    // ── Non-matrimony submit ──────────────────────────────────────────
    const handleOtherSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setError('');
        try {
            let endpoint = '/it-training/enquiry';
            if (serviceModal.type === 'abroad') endpoint = '/abroad/enquiry';
            else if (serviceModal.type === 'real-estate') endpoint = '/real-estate/contact';

            const payload = {
                ...otherForm,
                serviceType: serviceModal.type,
                name: `${otherForm.firstName || ''} ${otherForm.lastName || ''}`.trim(),
            };

            const emailReq = fetch('/api/send-enquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    formType: serviceModal.title || `Service Enquiry (${serviceModal.type})`,
                    subject: `New Enquiry: ${serviceModal.title || serviceModal.type} — ${payload.name}`,
                    replyTo: otherForm.email,
                    fields: payload,
                }),
            }).then((r) => r.ok).catch(() => false);

            let backendOk = false;
            try {
                const res = await api.post(endpoint, payload, { timeout: 6000 });
                backendOk = Boolean(res.data?.success);
            } catch {
                backendOk = false;
            }

            const emailOk = await emailReq;
            if (backendOk || emailOk) {
                setStatus('done');
            } else {
                setError('Could not connect to server.');
                setStatus('idle');
            }
        } catch {
            setError('Could not connect to server.');
            setStatus('idle');
        }
    };

    const steps = [
        { num: 1, label: 'Basic', icon: User },
        { num: 2, label: 'Payment', icon: CreditCard },
        { num: 3, label: 'Bio Data', icon: FileText },
    ];

    const focusCls = isRazorpayCheckout
        ? (isSpiritualCheckout ? 'focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10' : 'focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10')
        : 'focus:ring-2 focus:ring-rose-400';
    const inputCls = isRazorpayCheckout
        ? `w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl ${focusCls} outline-none text-sm font-medium text-slate-900 placeholder:text-slate-400 transition-all`
        : `w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl ${focusCls} outline-none text-sm font-medium transition-all`;
    const labelCls = isRazorpayCheckout
        ? 'block text-[11px] font-semibold text-slate-600 mb-1'
        : 'text-[10px] font-bold text-gray-400 uppercase tracking-widest';

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeServiceModal}
                className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                className={`relative w-full ${isRazorpayCheckout ? 'max-w-xl' : 'max-w-lg'} bg-white rounded-3xl shadow-2xl z-10 border border-slate-200/80 max-h-[92vh] overflow-hidden flex flex-col`}
            >
                {isRazorpayCheckout ? (
                    <div className={`${isSpiritualCheckout ? 'bg-gradient-to-r from-amber-50/90 via-gold-50/90 to-orange-50/70 border-b border-amber-200/80' : 'bg-gradient-to-r from-slate-50 via-blue-50/80 to-indigo-50/70 border-b border-slate-200'} px-6 py-5 flex items-start justify-between gap-4 flex-shrink-0`}>
                        <div>
                            <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 border ${isSpiritualCheckout ? 'bg-amber-100/90 border-amber-200 text-amber-800' : 'bg-blue-100/90 border-blue-200 text-blue-700'}`}>
                                <Lock size={10} /> {isSpiritualCheckout ? 'Master Avinash • Razorpay Checkout' : 'Sri Kanishka • Razorpay Checkout'}
                            </div>
                            <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-display leading-snug">
                                {status === 'done'
                                    ? 'Payment Confirmed'
                                    : isSpiritualCheckout
                                        ? 'Book Spiritual Consultation'
                                        : 'Complete Course Enrollment'}
                            </h2>
                            <p className="text-xs text-slate-600 mt-0.5">
                                {status === 'done'
                                    ? 'Your payment has been verified securely'
                                    : isSpiritualCheckout
                                        ? '1:1 Guidance (Yoga, Vastu, Healing, Pooja & Online Sessions)'
                                        : 'Instant batch confirmation & onboarding receipt'}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={closeServiceModal}
                            aria-label="Close modal"
                            className="p-2 bg-white hover:bg-slate-100 rounded-full text-slate-500 hover:text-slate-900 border border-slate-200 shadow-sm transition-colors flex-shrink-0 cursor-pointer"
                        >
                            <X size={17} />
                        </button>
                    </div>
                ) : null}

                <div className={`${isRazorpayCheckout ? 'p-6 sm:p-7' : 'p-6 md:p-8'} overflow-y-auto`}>
                    {/* Non-checkout Header */}
                    {!isRazorpayCheckout && (
                        <div className="flex justify-between items-start mb-5">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 font-display">
                                    {!isMatrimony
                                        ? serviceModal.title
                                        : isMatLoginMode
                                            ? 'Login to Matrimony'
                                            : matStep === 1
                                                ? 'Create Your Profile'
                                                : matStep === 2
                                                    ? 'Activate Your Profile'
                                                    : 'Complete Your Bio Data'}
                                </h2>
                                {isMatrimony && !isMatLoginMode && status !== 'done' && (
                                    <p className="text-xs text-gray-400 mt-1">
                                        {matStep === 1
                                            ? 'Enter your basic details to get started'
                                            : matStep === 2
                                                ? 'One-time lifetime registration fee'
                                                : 'Fill your detailed profile for better matches'}
                                    </p>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={closeServiceModal}
                                aria-label="Close modal"
                                className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors flex-shrink-0"
                            >
                                <X size={18} />
                            </button>
                        </div>
                    )}

                    {/* Step Indicator (matrimony only, not login) */}
                    {isMatrimony && !isMatLoginMode && status !== 'done' && (
                        <div className="flex items-center gap-0 mb-6">
                            {steps.map((s, i) => {
                                const Icon = s.icon;
                                const isActive = matStep === s.num;
                                const isDone = matStep > s.num;
                                return (
                                    <React.Fragment key={s.num}>
                                        <div className="flex flex-col items-center">
                                            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${isDone ? 'bg-rose-500 border-rose-500 text-white' : isActive ? 'bg-white border-rose-500 text-rose-600' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                                                {isDone ? <CheckCircle size={16} /> : <Icon size={15} />}
                                            </div>
                                            <span className={`text-[10px] font-bold mt-1 ${isActive ? 'text-rose-500' : isDone ? 'text-rose-400' : 'text-gray-400'}`}>{s.label}</span>
                                        </div>
                                        {i < steps.length - 1 && (
                                            <div className={`flex-1 h-0.5 mb-4 mx-1 rounded-full transition-all ${matStep > s.num ? 'bg-rose-400' : 'bg-gray-200'}`} />
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </div>
                    )}

                    {/* ── SUCCESS ───────────────────────────────────────── */}
                    {status === 'done' ? (
                        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
                            <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                                <CheckCircle size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2 font-display">
                                {paymentReceipt
                                    ? (isSpiritualCheckout ? 'Consultation Confirmed!' : 'Enrollment Confirmed!')
                                    : isMatrimony
                                        ? 'Profile Complete!'
                                        : 'Request Received!'}
                            </h3>
                            <p className="text-gray-500 text-sm mb-6">
                                {paymentReceipt
                                    ? `Thank you, ${paymentReceipt.customerName}. Your ${isSpiritualCheckout ? 'consultation booking' : 'course registration'} is verified.`
                                    : isMatrimony
                                        ? 'Your matrimony profile is now fully active. Start finding your match!'
                                        : 'Our team will get back to you within 24 hours.'}
                            </p>

                            {paymentReceipt && (
                                <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-4 mb-6 text-left text-xs space-y-2">
                                    <div className="flex justify-between gap-4">
                                        <span className="text-gray-500 font-semibold">{isSpiritualCheckout ? 'Service' : 'Course'}</span>
                                        <span className="text-gray-900 font-bold text-right">{paymentReceipt.courseTitle}</span>
                                    </div>
                                    <div className="flex justify-between gap-4">
                                        <span className="text-gray-500 font-semibold">Amount Paid</span>
                                        <span className="text-emerald-700 font-bold font-sans">&#8377;{Number(paymentReceipt.amountInr || 0).toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between gap-4">
                                        <span className="text-gray-500 font-semibold">Payment ID</span>
                                        <span className="text-gray-900 font-mono break-all text-right">{paymentReceipt.paymentId}</span>
                                    </div>
                                    <div className="flex justify-between gap-4">
                                        <span className="text-gray-500 font-semibold">Order ID</span>
                                        <span className="text-gray-700 font-mono break-all text-right">{paymentReceipt.orderId}</span>
                                    </div>
                                    {paymentReceipt.preferredDate && (
                                        <div className="flex justify-between gap-4">
                                            <span className="text-gray-500 font-semibold">Preferred Date</span>
                                            <span className="text-gray-800 font-semibold text-right">{paymentReceipt.preferredDate}</span>
                                        </div>
                                    )}
                                    {paymentReceipt.batchMode && (
                                        <div className="flex justify-between gap-4">
                                            <span className="text-gray-500 font-semibold">{isSpiritualCheckout ? 'Session Mode' : 'Preferred Batch'}</span>
                                            <span className="text-gray-800 font-semibold text-right">{paymentReceipt.batchMode}</span>
                                        </div>
                                    )}
                                    <div className="pt-2 border-t border-blue-100 text-[11px] font-medium text-blue-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                        <span>
                                            {paymentReceipt.emailSent
                                                ? 'Confirmation email & receipt have been sent via Nodemailer.'
                                                : 'Payment verified! Save your Payment ID for instant onboarding.'}
                                        </span>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    navigator.clipboard?.writeText(paymentReceipt.paymentId || '');
                                                    showToast('Payment ID copied!', 'success');
                                                }}
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-blue-700 font-bold hover:bg-blue-100 transition-colors cursor-pointer"
                                            >
                                                <Copy size={12} /> Copy ID
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const lines = [
                                                        'SRI KANISHKA ASSOCIATES — PAYMENT RECEIPT',
                                                        '========================================',
                                                        `Customer Name : ${paymentReceipt.customerName}`,
                                                        `Service/Course: ${paymentReceipt.courseTitle}`,
                                                        `Amount Paid   : INR ${Number(paymentReceipt.amountInr || 0).toLocaleString('en-IN')}`,
                                                        `Payment ID    : ${paymentReceipt.paymentId}`,
                                                        `Order ID      : ${paymentReceipt.orderId}`,
                                                        paymentReceipt.preferredDate ? `Preferred Date: ${paymentReceipt.preferredDate}` : null,
                                                        paymentReceipt.batchMode ? `Session/Batch : ${paymentReceipt.batchMode}` : null,
                                                        `Verified At   : ${paymentReceipt.paidAt || new Date().toLocaleString('en-IN')}`,
                                                        '========================================',
                                                    ].filter(Boolean).join('\n');
                                                    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
                                                    const url = URL.createObjectURL(blob);
                                                    const a = document.createElement('a');
                                                    a.href = url;
                                                    a.download = `Receipt_${paymentReceipt.paymentId || 'payment'}.txt`;
                                                    a.click();
                                                    URL.revokeObjectURL(url);
                                                    showToast('Receipt saved to your device!', 'success');
                                                }}
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                                            >
                                                <Download size={12} /> Save Receipt
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={closeServiceModal}
                                className="px-8 py-2.5 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors"
                            >
                                Close
                            </button>
                        </motion.div>

                    ) : isRazorpayCheckout ? (
                        /* ── RAZORPAY CHECKOUT (IT COURSE & SPIRITUAL CONSULTATION) ── */
                        <form onSubmit={handleRazorpayCheckout} className="space-y-4">
                            {error && (
                                <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-xs font-medium border border-red-200">
                                    {error}
                                </div>
                            )}

                            {/* Order Summary Card */}
                            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                                        <BookOpen size={13} className={isSpiritualCheckout ? 'text-amber-600' : 'text-blue-600'} />
                                        {isSpiritualCheckout ? 'Consultation Service' : 'Program Selection'}
                                    </label>
                                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${isSpiritualCheckout ? 'bg-amber-100 text-amber-800' : selectedCourse?.isTest ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                        {isSpiritualCheckout ? 'Consultation Offer' : selectedCourse?.isTest ? 'Test Mode' : 'Launch Offer'}
                                    </span>
                                </div>

                                {isSpiritualCheckout ? (
                                    <select
                                        name="serviceTitle"
                                        value={checkoutForm.serviceTitle}
                                        onChange={handleCheckoutChange}
                                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all cursor-pointer"
                                    >
                                        {SPIRITUAL_CONSULTATION.services.map((svc) => (
                                            <option key={svc} value={svc}>
                                                {svc}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <select
                                        name="courseId"
                                        value={checkoutForm.courseId}
                                        onChange={handleCheckoutChange}
                                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-pointer"
                                    >
                                        {courses.map((course) => (
                                            <option key={course.id} value={course.id}>
                                                {course.title} — ₹{Number(course.priceInr ?? ENROLLMENT_FEE_INR).toLocaleString('en-IN')}
                                            </option>
                                        ))}
                                    </select>
                                )}

                                <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
                                    <div className="flex items-center gap-2 text-xs text-slate-600">
                                        <Clock size={14} className={isSpiritualCheckout ? 'text-amber-600 flex-shrink-0' : 'text-blue-600 flex-shrink-0'} />
                                        <span>
                                            Duration:{' '}
                                            <strong className="text-slate-800">
                                                {isSpiritualCheckout ? SPIRITUAL_CONSULTATION.duration : selectedCourse?.duration}
                                            </strong>
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                                            {isSpiritualCheckout ? 'Consultation Fee' : 'Total Payable'}
                                        </span>
                                        <div className="flex items-baseline justify-end gap-2.5">
                                            {isSpiritualCheckout && (
                                                <span className="text-sm text-slate-400 line-through font-semibold font-sans">
                                                    &#8377;{SPIRITUAL_CONSULTATION.regularFeeInr}
                                                </span>
                                            )}
                                            <span className="text-2xl font-extrabold text-slate-900 font-sans tracking-tight">
                                                &#8377;{Number(amountInr).toLocaleString('en-IN')}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Learner / Client Details */}
                            <div className="space-y-3">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    {isSpiritualCheckout
                                        ? 'Your Details (For Appointment & Confirmation Email)'
                                        : 'Learner Details (For Receipt & Batch Access)'}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label className={labelCls}>First Name *</label>
                                        <div className="relative">
                                            <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                            <input
                                                required
                                                name="firstName"
                                                value={checkoutForm.firstName}
                                                onChange={handleCheckoutChange}
                                                type="text"
                                                className={`${inputCls} pl-9`}
                                                placeholder="Enter first name"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className={labelCls}>Last Name *</label>
                                        <input
                                            required
                                            name="lastName"
                                            value={checkoutForm.lastName}
                                            onChange={handleCheckoutChange}
                                            type="text"
                                            className={inputCls}
                                            placeholder="Enter last name"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label className={labelCls}>Email Address *</label>
                                        <div className="relative">
                                            <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                            <input
                                                required
                                                name="email"
                                                value={checkoutForm.email}
                                                onChange={handleCheckoutChange}
                                                type="email"
                                                className={`${inputCls} pl-9`}
                                                placeholder="you@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelCls}>Mobile Number *</label>
                                        <div className="flex rounded-xl border border-slate-200 bg-white overflow-hidden focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all">
                                            <span className="inline-flex items-center gap-1 px-3 bg-slate-50 border-r border-slate-200 text-xs font-bold text-slate-600 select-none">
                                                <Phone size={12} className="text-slate-400" /> +91
                                            </span>
                                            <input
                                                required
                                                name="phone"
                                                value={checkoutForm.phone}
                                                onChange={handleCheckoutChange}
                                                type="tel"
                                                inputMode="numeric"
                                                minLength={10}
                                                maxLength={10}
                                                className="w-full px-3 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none bg-white"
                                                placeholder="9876543210"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label className={labelCls}>City / Location *</label>
                                        <input
                                            required
                                            name="city"
                                            value={checkoutForm.city}
                                            onChange={handleCheckoutChange}
                                            type="text"
                                            className={inputCls}
                                            placeholder="e.g. Hyderabad, Telangana"
                                        />
                                    </div>
                                    <div>
                                        <label className={labelCls}>
                                            {isSpiritualCheckout ? 'Concern / Purpose *' : 'Qualification / Current Role *'}
                                        </label>
                                        <input
                                            required
                                            name="qualification"
                                            value={checkoutForm.qualification}
                                            onChange={handleCheckoutChange}
                                            type="text"
                                            className={inputCls}
                                            placeholder={isSpiritualCheckout ? 'e.g. Home Vastu / Healing / Pooja' : 'e.g. B.Tech / Software Engineer'}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label className={labelCls}>
                                            {isSpiritualCheckout ? 'Consultation Type' : 'Experience Level'}
                                        </label>
                                        <select
                                            name="experience"
                                            value={checkoutForm.experience}
                                            onChange={handleCheckoutChange}
                                            className={inputCls}
                                        >
                                            {isSpiritualCheckout ? (
                                                <>
                                                    <option value="First-Time Consultation">First-Time Consultation</option>
                                                    <option value="Follow-Up Session">Follow-Up Session</option>
                                                    <option value="Family / Home Consultation">Family / Home Consultation</option>
                                                    <option value="Business / Office Consultation">Business / Office Consultation</option>
                                                </>
                                            ) : (
                                                <>
                                                    <option value="Student / Fresher">Student / Fresher</option>
                                                    <option value="Working Professional (1-3 Yrs)">Working Professional (1–3 Yrs)</option>
                                                    <option value="Senior / Career Switcher (3+ Yrs)">Senior / Career Switcher (3+ Yrs)</option>
                                                    <option value="Non-IT Background">Non-IT Background</option>
                                                </>
                                            )}
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelCls}>
                                            {isSpiritualCheckout ? 'Preferred Session Mode' : 'Preferred Batch Timing'}
                                        </label>
                                        <select
                                            name="batchMode"
                                            value={checkoutForm.batchMode}
                                            onChange={handleCheckoutChange}
                                            className={inputCls}
                                        >
                                            {isSpiritualCheckout ? (
                                                <>
                                                    <option value="Online (WhatsApp / Zoom / Google Meet)">Online (WhatsApp / Zoom / Google Meet)</option>
                                                    <option value="In-Person (Home Visit)">In-Person (Home Visit)</option>
                                                    <option value="In-Person (Office Visit)">In-Person (Office Visit)</option>
                                                </>
                                            ) : (
                                                <>
                                                    <option value="Weekday Morning (IST)">Weekday Morning (IST)</option>
                                                    <option value="Weekday Evening (IST)">Weekday Evening (IST)</option>
                                                    <option value="Weekend Fast-Track">Weekend Fast-Track</option>
                                                    <option value="Flexible Live + Recorded">Flexible Live + Recorded</option>
                                                </>
                                            )}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className={labelCls}>
                                        Preferred Consultation Date *
                                    </label>
                                    <div className="relative">
                                        <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                        <input
                                            required
                                            type="date"
                                            min={todayIso}
                                            name="preferredDate"
                                            value={checkoutForm.preferredDate}
                                            onChange={handleCheckoutChange}
                                            className={`${inputCls} pl-9`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={labelCls}>
                                        {isSpiritualCheckout ? 'Notes / Questions' : 'Learning Goals / Notes'}{' '}
                                        <span className="font-normal text-slate-400">(Optional)</span>
                                    </label>
                                    <textarea
                                        name="notes"
                                        rows={2}
                                        value={checkoutForm.notes}
                                        onChange={handleCheckoutChange}
                                        className={`${inputCls} resize-none`}
                                        placeholder={isSpiritualCheckout
                                            ? 'Preferred time slot or any specific spiritual/Vastu questions...'
                                            : 'Share your preferred start date, career goals, or questions...'}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'payment_loading' || status === 'loading'}
                                className={`w-full py-3.5 text-white font-semibold rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg transition-all disabled:opacity-70 cursor-pointer ${isSpiritualCheckout ? 'bg-gradient-to-r from-amber-600 to-gold-600 hover:from-amber-700 hover:to-gold-700 shadow-amber-600/20' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'}`}
                            >
                                {status === 'payment_loading' ? (
                                    <>
                                        <Loader2 className="animate-spin" size={18} /> Initiating Secure Order...
                                    </>
                                ) : status === 'loading' ? (
                                    <>
                                        <Loader2 className="animate-spin" size={18} /> Verifying Payment...
                                    </>
                                ) : (
                                    <>
                                        <Lock size={15} /> Pay ₹{Number(amountInr).toLocaleString('en-IN')} Securely <ArrowRight size={16} />
                                    </>
                                )}
                            </button>

                            <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 pt-1">
                                <span className="inline-flex items-center gap-1">
                                    <ShieldCheck size={13} className="text-emerald-600" /> 256-bit Encrypted
                                </span>
                                <span>•</span>
                                <span>UPI, Cards, NetBanking &amp; Wallets</span>
                            </div>
                        </form>

                    ) : !isMatrimony ? (
                        /* ── OTHER SERVICE FORM ──────────────────────── */
                        <form onSubmit={handleOtherSubmit} className="space-y-3">
                            {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs border border-red-100">{error}</div>}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1"><label className={labelCls}>First Name</label><input required name="firstName" value={otherForm.firstName} onChange={handleOtherChange} type="text" className={inputCls} placeholder="John" /></div>
                                <div className="space-y-1"><label className={labelCls}>Last Name</label><input required name="lastName" value={otherForm.lastName} onChange={handleOtherChange} type="text" className={inputCls} placeholder="Doe" /></div>
                            </div>
                            <div className="space-y-1"><label className={labelCls}>Email</label><input required name="email" value={otherForm.email} onChange={handleOtherChange} type="email" className={inputCls} placeholder="john@example.com" /></div>
                            <div className="space-y-1"><label className={labelCls}>Phone</label><input required name="phone" value={otherForm.phone} onChange={handleOtherChange} type="tel" inputMode="numeric" minLength={10} maxLength={10} className={inputCls} placeholder="9876543210" /></div>
                            {serviceModal.type === 'it' && (
                                <div className="space-y-1"><label className={labelCls}>Preferred Course</label>
                                    <select name="preferredCourse" value={otherForm.preferredCourse} onChange={handleOtherChange} className={inputCls}>
                                        {courses.map((course) => (
                                            <option key={course.id} value={course.title}>{course.title}</option>
                                        ))}
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            )}
                            {serviceModal.type === 'abroad' && (
                                <>
                                    <div className="space-y-1"><label className={labelCls}>Preferred Destination</label>
                                        <select name="country" value={otherForm.country} onChange={handleOtherChange} className={inputCls} required={serviceModal.type === 'abroad'}>
                                            <option value="">Select a country</option>
                                            <option value="United States">United States</option>
                                            <option value="United Kingdom">United Kingdom</option>
                                            <option value="Canada">Canada</option>
                                            <option value="Australia">Australia</option>
                                            <option value="Europe">Europe</option>
                                            <option value="Other">Not Sure Yet</option>
                                        </select>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1"><label className={labelCls}>Preferred Date</label>
                                            <input type="date" name="preferredDate" value={otherForm.preferredDate} onChange={handleOtherChange} className={inputCls} />
                                        </div>
                                        <div className="space-y-1"><label className={labelCls}>Preferred Time</label>
                                            <select name="preferredTime" value={otherForm.preferredTime} onChange={handleOtherChange} className={inputCls}>
                                                <option value="">Select time slot</option>
                                                <option value="Morning">Morning (9 AM - 12 PM)</option>
                                                <option value="Afternoon">Afternoon (12 PM - 4 PM)</option>
                                                <option value="Evening">Evening (4 PM - 7 PM)</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className={labelCls}>Questions or Goals</label>
                                        <textarea name="message" value={otherForm.message} onChange={handleOtherChange} rows="2" className={`${inputCls} resize-none`} placeholder="Tell us about your educational goals..." />
                                    </div>
                                </>
                            )}
                            {serviceModal.type === 'real-estate' && (
                                <>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1"><label className={labelCls}>Estimated Budget</label>
                                            <select name="budget" value={otherForm.budget} onChange={handleOtherChange} className={inputCls} required={serviceModal.type === 'real-estate'}>
                                                <option value="">Select Budget</option>
                                                <option>Under 50 Lakhs</option>
                                                <option>50 Lakhs - 1 Crore</option>
                                                <option>1 Crore - 5 Crores</option>
                                                <option>5 Crores +</option>
                                            </select>
                                        </div>
                                        <div className="space-y-1"><label className={labelCls}>Timeline</label>
                                            <select name="timeline" value={otherForm.timeline} onChange={handleOtherChange} className={inputCls} required={serviceModal.type === 'real-estate'}>
                                                <option value="">Select Timeline</option>
                                                <option>Immediately</option>
                                                <option>Within 3 Months</option>
                                                <option>Within 6 Months</option>
                                                <option>Just Browsing</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className={labelCls}>Additional Message</label>
                                        <textarea name="message" value={otherForm.message} onChange={handleOtherChange} rows="2" className={`${inputCls} resize-none`} placeholder="Specific requirements or questions..." />
                                    </div>
                                </>
                            )}
                            {serviceModal.type !== 'abroad' && (
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className={labelCls}>Preferred Date *</label>
                                        <input
                                            required
                                            type="date"
                                            min={todayIso}
                                            name="preferredDate"
                                            value={otherForm.preferredDate}
                                            onChange={handleOtherChange}
                                            className={inputCls}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className={labelCls}>Preferred Time</label>
                                        <select name="preferredTime" value={otherForm.preferredTime} onChange={handleOtherChange} className={inputCls}>
                                            <option value="">Select time slot</option>
                                            <option value="Morning">Morning (9 AM - 12 PM)</option>
                                            <option value="Afternoon">Afternoon (12 PM - 4 PM)</option>
                                            <option value="Evening">Evening (4 PM - 7 PM)</option>
                                        </select>
                                    </div>
                                </div>
                            )}
                            <button type="submit" disabled={status === 'loading'} className="w-full py-3 bg-gray-900 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm hover:bg-rose-600 transition-colors mt-2">
                                {status === 'loading' ? <Loader2 className="animate-spin" size={18} /> : <><Send size={16} /> Submit Application</>}
                            </button>
                        </form>

                    ) : matStep === 1 ? (
                        /* ── STEP 1: BASIC DETAILS / LOGIN ───────────── */
                        <form onSubmit={handleBasicSubmit} className="space-y-3">
                            {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs border border-red-100">{error}</div>}
                            {isMatLoginMode ? (
                                <>
                                    <div className="space-y-1"><label className={labelCls}>Email Address</label><input required name="email" value={basicData.email} onChange={handleBasicChange} type="email" className={inputCls} placeholder="john@example.com" /></div>
                                    <div className="space-y-1"><label className={labelCls}>Password</label><input required name="password" value={basicData.password} onChange={handleBasicChange} type="password" className={inputCls} placeholder="••••••••" /></div>
                                </>
                            ) : (
                                <>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1"><label className={labelCls}>First Name</label><input required name="firstName" value={basicData.firstName} onChange={handleBasicChange} minLength={2} maxLength={30} type="text" className={inputCls} placeholder="John" /></div>
                                        <div className="space-y-1"><label className={labelCls}>Last Name</label><input required name="lastName" value={basicData.lastName} onChange={handleBasicChange} minLength={2} maxLength={30} type="text" className={inputCls} placeholder="Doe" /></div>
                                    </div>
                                    <div className="space-y-1"><label className={labelCls}>Email Address</label><input required name="email" value={basicData.email} onChange={handleBasicChange} type="email" className={inputCls} placeholder="john@example.com" /></div>
                                    <div className="space-y-1">
                                        <label className={labelCls}>Phone <span className="normal-case tracking-normal text-rose-400 font-normal">(10 digits)</span></label>
                                        <input required name="phone" value={basicData.phone} onChange={handleBasicChange} type="tel" inputMode="numeric" minLength={10} maxLength={10} className={inputCls} placeholder="9876543210" />
                                        {basicData.phone.length > 0 && basicData.phone.length < 10 && <p className="text-[10px] text-rose-400 mt-0.5">{10 - basicData.phone.length} more digit{10 - basicData.phone.length !== 1 ? 's' : ''} needed</p>}
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1"><label className={labelCls}>Gender</label>
                                            <select name="gender" value={basicData.gender} onChange={handleBasicChange} className={inputCls}>
                                                <option>Male</option><option>Female</option>
                                            </select>
                                        </div>
                                        <div className="space-y-1">
                                            <label className={labelCls}>Date of Birth <span className="normal-case tracking-normal text-rose-400 font-normal">(18–60 yrs)</span></label>
                                            <input required name="dob" value={basicData.dob} onChange={handleBasicChange} type="date" min={dobMin} max={dobMax} className={inputCls} />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className={labelCls}>Password <span className="normal-case tracking-normal text-rose-400 font-normal">(min 8 chars)</span></label>
                                        <input required name="password" value={basicData.password} onChange={handleBasicChange} type="password" minLength={8} className={inputCls} placeholder="••••••••" />
                                        {basicData.password.length > 0 && basicData.password.length < 8 && <p className="text-[10px] text-rose-400 mt-0.5">{8 - basicData.password.length} more character{8 - basicData.password.length !== 1 ? 's' : ''} needed</p>}
                                    </div>
                                    {/* Profile Photo */}
                                    <div className="space-y-1">
                                        <label className={labelCls}>Profile Photo</label>
                                        <div className="flex items-center gap-4 p-3 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl hover:border-rose-300 transition-colors">
                                            {photoPreview ? (
                                                <div className="relative w-16 h-16 flex-shrink-0 group">
                                                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover rounded-lg shadow" />
                                                    <button type="button" onClick={() => { setProfilePhoto(null); setPhotoPreview(null); }} className="absolute -top-1.5 -right-1.5 bg-red-500 text-white p-0.5 rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"><X size={12} /></button>
                                                </div>
                                            ) : (
                                                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 flex-shrink-0">
                                                    <User size={24} />
                                                </div>
                                            )}
                                            <div>
                                                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="profile-photo-upload" required />
                                                <label htmlFor="profile-photo-upload" className="cursor-pointer text-xs bg-rose-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-rose-600 transition-colors">
                                                    {profilePhoto ? 'Change Photo' : 'Upload Photo'}
                                                </label>
                                                <p className="text-[10px] text-gray-400 mt-1">JPG, PNG · Max 50MB</p>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                            <button type="submit" disabled={status === 'loading'} className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg shadow-rose-200 hover:shadow-xl transition-all mt-2">
                                {status === 'loading' ? <Loader2 className="animate-spin" size={18} /> : <>{isMatLoginMode ? 'Login' : 'Continue to Payment'} <ArrowRight size={16} /></>}
                            </button>
                            <div className="text-center">
                                <button type="button" onClick={() => setIsMatLoginMode(!isMatLoginMode)} className="text-xs font-bold text-gray-400 hover:text-rose-500 transition-colors">
                                    {isMatLoginMode ? 'Need an account? Register Here' : 'Already registered? Login Here'}
                                </button>
                            </div>
                        </form>

                    ) : matStep === 2 ? (
                        /* ── STEP 2: PAYMENT ─────────────────────────── */
                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="py-2 text-center">
                            <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-100">
                                <ShieldCheck size={32} />
                            </div>
                            <div className="bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100 rounded-2xl p-5 mb-5 text-left">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 text-center">Lifetime Registration</p>
                                <div className="text-center mb-4">
                                    <span className="text-4xl font-black text-gray-900">₹499</span>
                                    <span className="text-gray-400 text-sm ml-2">one-time · no renewal</span>
                                </div>
                                <ul className="space-y-1.5">
                                    {['Unlimited profile browsing', 'Direct contact with matches', 'Priority listing', 'Dedicated relationship manager', 'Lifetime visibility'].map((f, i) => (
                                        <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                                            <CheckCircle size={13} className="text-rose-400 flex-shrink-0" /> {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs border border-red-100 mb-3">{error}</div>}
                            <button onClick={handlePayment} disabled={status === 'payment_loading'} className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg shadow-rose-200 hover:shadow-xl transition-all">
                                {status === 'payment_loading' ? <Loader2 className="animate-spin" size={18} /> : <><CreditCard size={16} /> Pay ₹499 & Continue <ArrowRight size={16} /></>}
                            </button>
                            <p className="text-[10px] text-gray-400 mt-3">Secure payment · Profile review after payment</p>
                        </motion.div>

                    ) : (
                        /* ── STEP 3: BIO DATA ────────────────────────── */
                        <motion.form initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleBioSubmit} className="space-y-3">
                            {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs border border-red-100">{error}</div>}

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1"><label className={labelCls}>Profile For</label>
                                    <select name="profileFor" value={bioData.profileFor} onChange={handleBioChange} className={inputCls}>
                                        <option>Myself</option><option>Son</option><option>Daughter</option><option>Sibling</option>
                                    </select>
                                </div>
                                <div className="space-y-1"><label className={labelCls}>Marital Status</label>
                                    <select name="maritalStatus" value={bioData.maritalStatus} onChange={handleBioChange} className={inputCls}>
                                        <option>Never Married</option><option>Divorced</option><option>Widowed</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1"><label className={labelCls}>Religion</label>
                                    <select name="religion" value={bioData.religion} onChange={handleBioChange} className={inputCls}>
                                        <option>Hindu</option><option>Christian</option><option>Muslim</option><option>Sikh</option><option>Other</option>
                                    </select>
                                </div>
                                <div className="space-y-1"><label className={labelCls}>Caste / Sub-Caste</label>
                                    <input required name="caste" value={bioData.caste} onChange={handleBioChange} type="text" className={inputCls} placeholder="E.g. Brahmin" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1"><label className={labelCls}>Mother Tongue</label>
                                    <input required name="motherTongue" value={bioData.motherTongue} onChange={handleBioChange} type="text" className={inputCls} placeholder="Telugu, Hindi…" />
                                </div>
                                <div className="space-y-1"><label className={labelCls}>Height</label>
                                    <select name="height" value={bioData.height} onChange={handleBioChange} className={inputCls}>
                                        <option value="">Select</option>
                                        {["4'6\"", "4'8\"", "4'10\"", "5'0\"", "5'1\"", "5'2\"", "5'3\"", "5'4\"", "5'5\"", "5'6\"", "5'7\"", "5'8\"", "5'9\"", "5'10\"", "5'11\"", "6'0\"", "6'1\"", "6'2\"", "6'3\""].map((h) => <option key={h}>{h}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1"><label className={labelCls}>Education</label>
                                    <input required name="education" value={bioData.education} onChange={handleBioChange} type="text" className={inputCls} placeholder="B.Tech, MBA…" />
                                </div>
                                <div className="space-y-1"><label className={labelCls}>Profession</label>
                                    <input required name="profession" value={bioData.profession} onChange={handleBioChange} type="text" className={inputCls} placeholder="Software Engineer…" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1"><label className={labelCls}>Annual Income</label>
                                    <select name="annualIncome" value={bioData.annualIncome} onChange={handleBioChange} className={inputCls}>
                                        <option value="">Select</option>
                                        {['Below ₹3 LPA', '₹3–5 LPA', '₹5–10 LPA', '₹10–15 LPA', '₹15–25 LPA', '₹25–50 LPA', 'Above ₹50 LPA'].map((i) => <option key={i}>{i}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-1"><label className={labelCls}>City</label>
                                    <input required name="city" value={bioData.city} onChange={handleBioChange} type="text" className={inputCls} placeholder="Hyderabad" />
                                </div>
                            </div>

                            <div className="space-y-1"><label className={labelCls}>State</label>
                                <input required name="state" value={bioData.state} onChange={handleBioChange} type="text" className={inputCls} placeholder="Telangana" />
                            </div>

                            <div className="space-y-1"><label className={labelCls}>About Yourself</label>
                                <textarea name="about" value={bioData.about} onChange={handleBioChange} rows={2} className={inputCls + ' resize-none'} placeholder="A brief description about yourself, your family and expectations…" />
                            </div>

                            <button type="submit" disabled={status === 'biodata_loading'} className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg shadow-rose-200 hover:shadow-xl transition-all mt-1">
                                {status === 'biodata_loading' ? <Loader2 className="animate-spin" size={18} /> : <><CheckCircle size={16} /> Complete My Profile</>}
                            </button>
                            <p className="text-[10px] text-gray-400 text-center">You can update these details anytime from your profile</p>
                        </motion.form>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

const ServiceModal = () => {
    const { serviceModal } = useUI();
    const modalKey = `${serviceModal.type}-${serviceModal.title}-${serviceModal.isLoginMode}-${serviceModal.payload?.courseId ?? ''}`;

    return (
        <AnimatePresence>
            {serviceModal.isOpen && <ServiceModalContent key={modalKey} />}
        </AnimatePresence>
    );
};

export default ServiceModal;
