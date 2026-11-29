import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle,
    ArrowRight,
    Star,
    Phone,
    X,
    Layers,
    BookOpen,
    Clock,
    Zap,
    Laptop,
    ShieldCheck,
    TrendingUp,
    CreditCard,
    Briefcase,
    Users,
    Award,
} from 'lucide-react';
import { courses as rawCourses, jobOffers, ENROLLMENT_FEE_INR } from '../../data/mockData';
import { useUI } from '../../context/useUI';
import api from '../../api/client';

const COURSE_EXTENSIONS = {
    1: {
        about: "Our Full Stack Development track focuses on building scalable, production-ready web applications. You will master frontend reactivity, backend APIs, database optimization, and cloud deployment.",
        syllabus: ["Architecture of MERN", "React Hooks & Context", "Node.js Event Loop", "Database Indexing", "Deployment on AWS"],
        outcomes: ["Certified Full Stack Architect", "10+ Real-world Projects", "MNC Interview Prep"],
        salary: "8 - 15 LPA",
        role: "Full Stack Engineer"
    },
    2: {
        about: "Designed for engineers building resilient cloud infrastructure. Cover Infrastructure as Code, automated CI/CD delivery, container orchestration, and high-availability monitoring.",
        syllabus: ["AWS Core Services", "Docker Containerization", "Kubernetes Orchestration", "CI/CD Pipelines", "IaC with Terraform"],
        outcomes: ["DevOps Professional Cert", "Cloud Migration Projects", "Infrastructure Mastery"],
        salary: "12 - 25 LPA",
        role: "Cloud & DevOps Engineer"
    },
    3: {
        about: "Move from Python fundamentals to production machine learning models, deep learning with TensorFlow, NLP workflows, and end-to-end data pipelines.",
        syllabus: ["Statistics for AI", "Machine Learning Models", "Deep Learning with TensorFlow", "Natural Language Processing", "Big Data Analytics"],
        outcomes: ["Applied AI Portfolio", "NLP & Vision Projects", "Model Deployment"],
        salary: "15 - 30 LPA",
        role: "Data Scientist / ML"
    },
    4: {
        about: "Develop practical offensive and defensive security skills: network penetration testing, OWASP application hardening, incident response, and enterprise risk compliance.",
        syllabus: ["Network Penetration", "Risk Assessment", "Web App Security", "Incident Response", "Compliance Standards"],
        outcomes: ["Ethical Hacking Labs", "Security Audit Projects", "SOC Readiness"],
        salary: "10 - 20 LPA",
        role: "Security Analyst"
    },
};

const ITServices = () => {
    const [activeTab, setActiveTab] = useState('courses');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [expandedCourse, setExpandedCourse] = useState(null);
    const { openServiceModal } = useUI();

    const openEnrollment = () => setIsFormOpen(true);
    const closeEnrollment = () => setIsFormOpen(false);

    const toggleDetails = (id) => {
        setExpandedCourse(expandedCourse === id ? null : id);
    };

    const scrollToTracks = () => {
        setActiveTab('courses');
        document.getElementById('it-tracks')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleDirectCheckout = (course = rawCourses[0]) => {
        if (!course) return;
        openServiceModal(
            'it-checkout',
            `Enroll: ${course.title}`,
            false,
            {
                courseId: course.id,
                amountInr: course.priceInr ?? ENROLLMENT_FEE_INR,
                courseTitle: course.title,
            }
        );
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            {/* Executive Dark Hero Section */}
            <section className="relative overflow-hidden bg-slate-950 pt-32 pb-20 md:pt-36 md:pb-24">
                <div className="absolute inset-0 pointer-events-none">
                    <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                        alt="IT Training Team"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/95 to-blue-950/85" />
                    <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-blue-600/20 blur-3xl" />
                    <div className="absolute -bottom-32 -left-20 w-[420px] h-[420px] rounded-full bg-indigo-600/15 blur-3xl" />
                </div>

                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Column: Core Copy & Actions */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="lg:col-span-7"
                        >
                            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/25 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-6">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                Enterprise IT Academy • Live Mentorship
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-display leading-[1.08] tracking-tight mb-6">
                                Build Your{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-300">
                                    Tech Future
                                </span>
                            </h1>

                            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed mb-8">
                                Industry-validated curriculum, live architectural projects, and structured placement support mentored by senior engineers from leading MNCs.
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                <button
                                    type="button"
                                    onClick={scrollToTracks}
                                    className="px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-950/60 transition-all flex items-center gap-2.5 cursor-pointer"
                                >
                                    Explore Courses <ArrowRight size={18} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDirectCheckout(rawCourses[0])}
                                    className="px-6 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-semibold text-sm sm:text-base transition-all flex items-center gap-2 cursor-pointer"
                                >
                                    <CreditCard size={17} className="text-blue-600" /> Enroll Seat (₹{ENROLLMENT_FEE_INR})
                                </button>
                                <button
                                    type="button"
                                    onClick={openEnrollment}
                                    className="px-5 py-3.5 rounded-xl border border-white/20 text-slate-200 hover:bg-white/10 font-semibold text-sm transition-all cursor-pointer"
                                >
                                    Free Counselling
                                </button>
                            </div>

                            {/* Executive Trust Metrics */}
                            <div className="grid grid-cols-3 gap-6 max-w-lg mt-10 pt-8 border-t border-white/10">
                                <div>
                                    <div className="text-2xl sm:text-3xl font-bold text-white font-display">{rawCourses.length} Tracks</div>
                                    <div className="text-xs text-slate-400 font-medium mt-0.5">Role-Aligned Programs</div>
                                </div>
                                <div>
                                    <div className="text-2xl sm:text-3xl font-bold text-emerald-400 font-display">₹{ENROLLMENT_FEE_INR}</div>
                                    <div className="text-xs text-slate-400 font-medium mt-0.5">Razorpay Seat Lock</div>
                                </div>
                                <div>
                                    <div className="text-2xl sm:text-3xl font-bold text-sky-400 font-display">8–25 LPA</div>
                                    <div className="text-xs text-slate-400 font-medium mt-0.5">Target Outcome Range</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Clean Framed Showcase Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.1 }}
                            className="lg:col-span-5"
                        >
                            <div className="rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-white/10 p-4 sm:p-5 shadow-2xl">
                                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-800">
                                    <img
                                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
                                        alt="Collaborative software engineering cohort"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                                        <span className="px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-xs font-semibold text-white border border-white/10">
                                            Live Mentor Cohorts
                                        </span>
                                        <span className="px-3 py-1 rounded-lg bg-emerald-500/90 text-xs font-bold text-slate-950">
                                            Admissions Open
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-white/10 text-left">
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                                        <Users size={16} className="text-sky-400 mb-1.5" />
                                        <div className="text-xs font-semibold text-white">1:1 Guidance</div>
                                        <div className="text-[11px] text-slate-400">Mock Interviews</div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                                        <Briefcase size={16} className="text-blue-400 mb-1.5" />
                                        <div className="text-xs font-semibold text-white">Live Capstone</div>
                                        <div className="text-[11px] text-slate-400">Production Apps</div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                                        <Award size={16} className="text-emerald-400 mb-1.5" />
                                        <div className="text-xs font-semibold text-white">Verified Cert</div>
                                        <div className="text-[11px] text-slate-400">Placement Desk</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Courses / Placements Section */}
            <div id="it-tracks" className="container-custom py-16 md:py-20 scroll-mt-20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 border-b border-slate-200 pb-8">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block">
                            Career Programs
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-display">
                            Specialized Tracks
                        </h2>
                        <p className="text-slate-600 mt-2 text-base">
                            Select a course to reserve your batch seat instantly or review full curriculum.
                        </p>
                    </div>
                    <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 flex gap-1.5">
                        <button
                            type="button"
                            onClick={() => setActiveTab('courses')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === 'courses' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
                        >
                            Courses ({rawCourses.length})
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('jobs')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === 'jobs' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
                        >
                            Placements ({jobOffers.length})
                        </button>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'courses' ? (
                        <motion.div
                            key="courses"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-8"
                        >
                            {rawCourses.map((course, idx) => {
                                const ext = COURSE_EXTENSIONS[course.id] || {
                                    about: `This ${course.title} program covers foundational principles through production-grade system patterns with guided live projects.`,
                                    outcomes: ["Professional Cert", "Capstone Project", "MNC Prep"],
                                    salary: "6 - 12 LPA",
                                    role: "Software Professional",
                                    syllabus: ["Core Fundamentals", "Applied Modules", "Live Capstone"]
                                };
                                return (
                                    <motion.div
                                        key={course.id}
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        className={`bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/90 flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-stretch transition-all duration-300 hover:shadow-xl hover:border-blue-200`}
                                    >
                                        {/* Image Side */}
                                        <div className="md:w-5/12 relative min-h-[220px] md:min-h-full overflow-hidden group bg-slate-100">
                                            <img
                                                src={course.image}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                alt={course.title}
                                            />
                                            <div className="absolute top-4 left-4">
                                                <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-slate-800 shadow-sm border border-slate-200/70">
                                                    {course.level}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Content Side */}
                                        <div className="md:w-7/12 p-6 md:p-8 flex flex-col justify-center">
                                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                                <div className="flex items-center gap-1.5 text-amber-500 font-bold text-sm">
                                                    <Star size={14} fill="currentColor" /> {course.rating}
                                                    <span className="text-slate-400 font-medium text-xs">({course.reviews} Learners)</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs">
                                                    <span className="flex items-center gap-1 text-slate-500 font-semibold">
                                                        <Clock size={13} /> {course.duration}
                                                    </span>
                                                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                                                        ₹{course.priceInr ?? ENROLLMENT_FEE_INR} Registration
                                                    </span>
                                                </div>
                                            </div>

                                            <h3 className="text-2xl font-bold text-slate-900 mb-3 font-display leading-snug">
                                                {course.title}
                                            </h3>

                                            <div className="flex flex-wrap gap-1.5 mb-4">
                                                {course.tech.map((t, i) => (
                                                    <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 text-[11px] font-semibold rounded-full">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>

                                            <p className="text-slate-600 leading-relaxed text-sm mb-5 line-clamp-3">
                                                {ext.about}
                                            </p>

                                            {/* Key Info Grid */}
                                            <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-9 h-9 rounded-xl bg-white text-blue-600 border border-slate-200/70 flex items-center justify-center flex-shrink-0">
                                                        <TrendingUp size={16} />
                                                    </div>
                                                    <div>
                                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Est. Salary</div>
                                                        <div className="font-bold text-slate-900 text-sm">{ext.salary}</div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-9 h-9 rounded-xl bg-white text-indigo-600 border border-slate-200/70 flex items-center justify-center flex-shrink-0">
                                                        <Laptop size={16} />
                                                    </div>
                                                    <div>
                                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Role</div>
                                                        <div className="font-bold text-slate-900 text-sm">{ext.role}</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-2.5">
                                                <button
                                                    type="button"
                                                    onClick={() => handleDirectCheckout(course)}
                                                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                                                >
                                                    <CreditCard size={15} /> Enroll & Pay ₹{course.priceInr ?? ENROLLMENT_FEE_INR}
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => toggleDetails(course.id)}
                                                    className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-1.5 border cursor-pointer ${expandedCourse === course.id ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-600'}`}
                                                >
                                                    {expandedCourse === course.id ? 'Hide Syllabus' : 'View Syllabus'} <BookOpen size={14} />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={openEnrollment}
                                                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                                >
                                                    Enquire <ArrowRight size={14} />
                                                </button>
                                            </div>

                                            {/* Expandable Details Area */}
                                            <AnimatePresence>
                                                {expandedCourse === course.id && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="mt-5 pt-5 border-t border-slate-200 grid grid-cols-1 gap-4">
                                                            <div>
                                                                <div className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                                                                    <Layers size={13} /> Technical Curriculum
                                                                </div>
                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                                    {ext.syllabus.map((item, i) => (
                                                                        <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-2 text-xs text-slate-700 font-semibold">
                                                                            <ShieldCheck size={14} className="text-blue-600 flex-shrink-0" /> {item}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <div className="bg-slate-900 p-5 rounded-2xl text-white">
                                                                <div className="flex items-center gap-2 mb-3">
                                                                    <Zap size={15} className="text-amber-400" />
                                                                    <div className="font-semibold text-sm">Program Highlights</div>
                                                                </div>
                                                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                                    {[
                                                                        "200+ hours of live architecture training",
                                                                        "One-to-one mentorship with MNC Leads",
                                                                        "Weekly mock interviews & resume review",
                                                                        "Dedicated recruitment portal access"
                                                                    ].map((benefit, i) => (
                                                                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                                                                            <CheckCircle size={13} className="text-emerald-400 mt-0.5 flex-shrink-0" /> {benefit}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="jobs"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-5"
                        >
                            {jobOffers.map((job) => (
                                <div key={job.id} className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                                    <div className="flex items-center gap-5">
                                        <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-700 font-bold text-2xl border border-emerald-200 flex-shrink-0">
                                            {job.role[0]}
                                        </div>
                                        <div>
                                            <div className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wider mb-1.5 border border-emerald-200">
                                                Active Hiring
                                            </div>
                                            <h3 className="text-xl md:text-2xl font-bold text-slate-900 font-display">{job.role}</h3>
                                            <p className="text-slate-500 text-sm font-medium">{job.company} • {job.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                                        <div>
                                            <div className="text-2xl font-bold text-slate-900 font-display">{job.package}</div>
                                            <div className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">Base CTC</div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={openEnrollment}
                                            className="px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold text-sm hover:bg-emerald-600 transition-colors cursor-pointer"
                                        >
                                            Quick Apply
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Testimonials */}
            <section className="py-20 bg-slate-950 text-white overflow-hidden relative">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
                <div className="container-custom relative z-10">
                    <div className="text-center mb-14">
                        <span className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2 block">Alumni Outcomes</span>
                        <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-3">Minds Transformed</h2>
                        <p className="text-slate-400 text-base">Success stories from engineers placed across leading global organizations.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: "Priya Sharma", role: "Sr. Dev @ Infosys", text: "The architectural depth of this program is unmatched in India." },
                            { name: "Rahul Verma", role: "Cloud Lead @ TCS", text: "From basics to Kubernetes, the transition was seamless." },
                            { name: "Anita Gupta", role: "Architect @ Wipro", text: "Best investment for a high-pay IT career." }
                        ].map((t, i) => (
                            <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between">
                                <div>
                                    <div className="text-sky-400 mb-4 font-display text-3xl leading-none">"</div>
                                    <p className="text-slate-300 mb-8 text-base leading-relaxed">{t.text}</p>
                                </div>
                                <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
                                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm text-white">
                                        {t.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-white text-sm">{t.name}</div>
                                        <div className="text-xs text-sky-400 font-semibold uppercase tracking-wider">{t.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Admissions Desk CTA */}
            <section className="py-16 bg-white border-t border-slate-200 text-center">
                <div className="container-custom">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600 mb-3 block">
                        Admissions Desk • Chanakya Sripathi
                    </span>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-4">
                        <a
                            href="tel:9441809692"
                            className="inline-flex items-center gap-3 text-3xl md:text-5xl font-bold text-slate-900 hover:text-blue-600 transition-colors font-display"
                        >
                            <Phone size={28} className="text-blue-600" /> 9441809692
                        </a>
                        <button
                            type="button"
                            onClick={openEnrollment}
                            className="px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-semibold text-sm transition-colors cursor-pointer"
                        >
                            Schedule Free Career Call
                        </button>
                    </div>
                </div>
            </section>

            {/* Enrollment Form Modal */}
            <AnimatePresence>
                {isFormOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/60"
                        onClick={closeEnrollment}
                    >
                        <motion.div
                            initial={{ scale: 0.94, opacity: 0, y: 16 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.94, opacity: 0, y: 16 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white w-full max-w-lg rounded-3xl shadow-2xl relative overflow-hidden border border-slate-200"
                        >
                            <button
                                type="button"
                                onClick={closeEnrollment}
                                aria-label="Close application form"
                                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-colors z-20"
                            >
                                <X size={16} />
                            </button>

                            <div className="p-6 md:p-8">
                                <EnrollmentForm onClose={closeEnrollment} />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// ── Enrollment Form Component ─────────────────────────────────────────────────
const COURSE_OPTIONS = [
    'Full Stack Development', 'Data Science & AI', 'Cloud & DevOps',
    'Python Programming', 'Cybersecurity', 'Web Design (UI/UX)',
    'Java & Spring Boot', 'React & Node.js', 'Digital Marketing', 'Other',
];

const EnrollmentForm = ({ onClose }) => {
    const { user } = useUI();
    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        course: '',
        experience: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            const res = await api.post('/it-training/enquiry', form);
            if (res.data.success) {
                setSuccess('Success! Our counselor will call you within 24 hours.');

                const message = `🎓 *NEW IT TRAINING APPLICATION*\n━━━━━━━━━━━━━━━━━━━━━━\n👤 *Name:* ${form.name}\n📧 *Email:* ${form.email}\n📞 *Phone:* ${form.phone}\n📚 *Course:* ${form.course}\n🎓 *Experience:* ${form.experience || 'Not Specified'}\n🎯 *Goals:* ${form.message || 'Not Specified'}\n━━━━━━━━━━━━━━━━━━━━━━\n_Sent securely from Sri Kanishka Platform_`;
                const whatsappUrl = `https://api.whatsapp.com/send?phone=919441809692&text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

                setForm({
                    name: user?.name || '',
                    email: user?.email || '',
                    phone: user?.phone || '',
                    course: '',
                    experience: '',
                    message: ''
                });

                setTimeout(() => {
                    if (onClose) onClose();
                }, 3000);
            } else {
                setError(res.data.message || 'Submission failed.');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Could not connect to server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative">
            <div className="mb-5">
                <h3 className="text-xl font-bold text-slate-900 font-display mb-1">Apply for Career Counselling</h3>
                <p className="text-slate-500 text-xs font-medium">Join the next cohort of mentored engineering tracks.</p>
            </div>

            {success && <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-sm text-center">{success}</div>}
            {error && <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 font-semibold text-sm text-center">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                        <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Enter your name" className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email</label>
                        <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Phone</label>
                        <input type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="+91 00000 00000" className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Course</label>
                        <select name="course" required value={form.course} onChange={handleChange} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium appearance-none">
                            <option value="">Select Course</option>
                            {COURSE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Experience Level</label>
                    <select name="experience" value={form.experience} onChange={handleChange} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium appearance-none">
                        <option value="">Choose Level</option>
                        <option value="Beginner">Student / New Graduate</option>
                        <option value="Intermediate">1-3 Years Experience</option>
                        <option value="Advanced">3+ Years Experience (Senior Role)</option>
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Your Goals</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={2} placeholder="What do you want to achieve with this course?" className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm resize-none font-medium" />
                </div>
                <button type="submit" disabled={loading} className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 active:scale-[0.99] transition-all text-sm mt-1">
                    {loading ? 'Submitting...' : 'Send Application'}
                </button>
            </form>
        </div>
    );
};

export default ITServices;
