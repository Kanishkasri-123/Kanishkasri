import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle,
    ArrowRight,
    Star,
    Phone,
    X,
    BookOpen,
    Clock,
    ShieldCheck,
    TrendingUp,
    CreditCard,
    Briefcase,
    Users,
    Award,
    Search,
    LayoutGrid,
    TableProperties,
    Calendar,
    GraduationCap,
    Sparkles,
    Laptop,
} from 'lucide-react';
import {
    courses as rawCourses,
    COURSE_CATEGORIES,
    jobOffers,
    ENROLLMENT_FEE_INR,
} from '../../data/mockData';
import { useUI } from '../../context/useUI';
import api from '../../api/client';

const formatInr = (value) => Number(value ?? ENROLLMENT_FEE_INR).toLocaleString('en-IN');

const ITServices = () => {
    const [activeTab, setActiveTab] = useState('courses');
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
    const [selectedCourseModal, setSelectedCourseModal] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const { openServiceModal } = useUI();

    const openEnrollment = () => setIsFormOpen(true);
    const closeEnrollment = () => setIsFormOpen(false);

    const careerCourses = useMemo(
        () => rawCourses.filter((c) => !c.isTest),
        []
    );

    const minLaunchFee = useMemo(
        () => Math.min(...careerCourses.map((c) => Number(c.priceInr ?? ENROLLMENT_FEE_INR))),
        [careerCourses]
    );

    const categoryCounts = useMemo(() => {
        const counts = { All: rawCourses.length };
        COURSE_CATEGORIES.slice(1).forEach((cat) => {
            counts[cat] = rawCourses.filter((c) => c.category === cat).length;
        });
        return counts;
    }, []);

    const filteredCourses = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return rawCourses.filter((course) => {
            const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
            if (!matchesCategory) return false;
            if (!q) return true;
            return (
                course.title.toLowerCase().includes(q) ||
                course.subtitle?.toLowerCase().includes(q) ||
                course.targetRole?.toLowerCase().includes(q) ||
                course.category?.toLowerCase().includes(q) ||
                course.tech.some((t) => t.toLowerCase().includes(q))
            );
        });
    }, [activeCategory, searchQuery]);

    const scrollToTracks = () => {
        setActiveTab('courses');
        document.getElementById('it-tracks')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleDirectCheckout = (course = rawCourses[0]) => {
        if (!course) return;
        setSelectedCourseModal(null);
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
        <div className="-mt-24 pt-24 min-h-screen bg-slate-50 text-slate-900">
            {/* Light Gold Executive Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#FDF8E7] via-[#FBF1CE] to-[#F3DF9B] border-b border-amber-200/80 pt-10 pb-14 md:pt-14 md:pb-16">
                <div className="absolute inset-0 pointer-events-none">
                    <div
                        className="absolute inset-0 opacity-35"
                        style={{
                            backgroundImage: 'linear-gradient(to right, #e5c878 1px, transparent 1px), linear-gradient(to bottom, #e5c878 1px, transparent 1px)',
                            backgroundSize: '42px 42px',
                        }}
                    />
                    <div className="absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-amber-300/35 blur-3xl" />
                    <div className="absolute -bottom-24 -left-20 w-[380px] h-[380px] rounded-full bg-yellow-200/45 blur-3xl" />
                </div>

                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        {/* Left Column */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45 }}
                            className="lg:col-span-6"
                        >
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-amber-300/90 text-amber-900 text-xs font-bold uppercase tracking-wider mb-5 shadow-xs">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                Enterprise IT Academy • Launch Batches Open
                            </div>

                            <h1 className="text-4xl sm:text-5xl xl:text-[3.35rem] font-extrabold text-slate-900 font-sans leading-[1.08] tracking-tight mb-4">
                                Build Your{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600">
                                    Tech Future
                                </span>
                            </h1>

                            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed mb-4">
                                Job-ready programs across Data Engineering, Multi-Cloud, AI, BI Analytics, Full Stack, and Cybersecurity — taught live by practicing MNC architects.
                            </p>

                            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs sm:text-sm font-bold mb-6">
                                <Users size={15} className="text-blue-600 shrink-0" />
                                <span>Separate batch for Non-IT to IT people.</span>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={scrollToTracks}
                                    className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2 cursor-pointer"
                                >
                                    Explore {careerCourses.length} Courses <ArrowRight size={17} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDirectCheckout(rawCourses[0])}
                                    className="px-5 py-3.5 rounded-xl bg-white text-slate-900 border border-slate-300 hover:border-blue-400 hover:bg-blue-50/40 font-semibold text-sm sm:text-base shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                                >
                                    <CreditCard size={16} className="text-blue-600" /> Enroll via Razorpay
                                </button>
                                <button
                                    type="button"
                                    onClick={openEnrollment}
                                    className="px-5 py-3.5 rounded-xl bg-white/90 hover:bg-white text-amber-900 border border-amber-300/90 font-semibold text-sm transition-all shadow-xs cursor-pointer"
                                >
                                    Free Counselling
                                </button>
                            </div>

                            {/* Clean Single-Line Trust Metrics Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mt-7">
                                <div className="bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl p-3.5 shadow-sm">
                                    <div className="text-lg sm:text-xl font-extrabold text-slate-900 font-sans whitespace-nowrap">{careerCourses.length} Tracks</div>
                                    <div className="text-xs text-slate-500 font-medium mt-0.5">Cloud, Data &amp; Dev</div>
                                </div>
                                <div className="bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl p-3.5 shadow-sm">
                                    <div className="text-lg sm:text-xl font-extrabold text-emerald-700 font-sans whitespace-nowrap">From ₹{formatInr(minLaunchFee)}</div>
                                    <div className="text-xs text-slate-500 font-medium mt-0.5">Special Launch Fees</div>
                                </div>
                                <div className="bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl p-3.5 shadow-sm">
                                    <div className="text-base sm:text-lg font-extrabold text-blue-700 font-sans whitespace-nowrap">2 Wks – 4 Mos</div>
                                    <div className="text-xs text-slate-500 font-medium mt-0.5">Structured Cohorts</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Interactive Bento Showcase */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.08 }}
                            className="lg:col-span-6 space-y-3"
                        >
                            <div className="rounded-3xl bg-white border border-amber-200/90 p-3.5 shadow-xl shadow-amber-900/10">
                                <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-slate-100">
                                    <img
                                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
                                        alt="Collaborative software engineering cohort"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-black/15" />

                                    <div className="absolute top-3 left-3">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-xs font-bold text-slate-900 shadow-sm">
                                            <Star size={12} className="text-amber-500" fill="currentColor" /> 4.9 Rated • 2,300+ Learners
                                        </span>
                                    </div>

                                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                                        <span className="px-3 py-1 rounded-lg bg-white/95 backdrop-blur-md text-xs font-bold text-slate-900 shadow-sm">
                                            Live Mentor Cohorts
                                        </span>
                                        <span className="px-3 py-1 rounded-lg bg-emerald-500 text-xs font-bold text-white shadow-sm">
                                            Launch Offer Active
                                        </span>
                                    </div>
                                </div>

                                {/* Quick-Jump Popular Tracks */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3">
                                    {rawCourses
                                        .filter((c) => [17, 18, 3].includes(c.id))
                                        .map((track) => (
                                            <button
                                                key={track.id}
                                                type="button"
                                                onClick={() => setSelectedCourseModal(track)}
                                                className="text-left p-3 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200/80 hover:border-blue-300 transition-all cursor-pointer group"
                                            >
                                                <div className="text-xs font-bold text-slate-900 group-hover:text-blue-700 truncate">
                                                    {track.title}
                                                </div>
                                                <div className="flex items-center justify-between gap-1 mt-1">
                                                    <span className="text-[11px] font-bold text-emerald-700">₹{formatInr(track.priceInr)}</span>
                                                    <span className="text-[10px] font-semibold text-slate-500">{track.duration}</span>
                                                </div>
                                            </button>
                                        ))}
                                </div>
                            </div>

                            {/* Compact Mentor Value Strip */}
                            <div className="grid grid-cols-3 gap-2.5">
                                <div className="bg-white border border-slate-200/90 rounded-2xl p-3 flex items-center gap-2.5 shadow-xs">
                                    <Users size={16} className="text-blue-600 flex-shrink-0" />
                                    <div>
                                        <div className="text-xs font-bold text-slate-900">1:1 Mentors</div>
                                        <div className="text-[10px] text-slate-500">Mock Interviews</div>
                                    </div>
                                </div>
                                <div className="bg-white border border-slate-200/90 rounded-2xl p-3 flex items-center gap-2.5 shadow-xs">
                                    <Briefcase size={16} className="text-indigo-600 flex-shrink-0" />
                                    <div>
                                        <div className="text-xs font-bold text-slate-900">Live Projects</div>
                                        <div className="text-[10px] text-slate-500">Production Apps</div>
                                    </div>
                                </div>
                                <div className="bg-white border border-slate-200/90 rounded-2xl p-3 flex items-center gap-2.5 shadow-xs">
                                    <Award size={16} className="text-emerald-600 flex-shrink-0" />
                                    <div>
                                        <div className="text-xs font-bold text-slate-900">Verified Cert</div>
                                        <div className="text-[10px] text-slate-500">Placement Desk</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Courses / Placements Catalog Section */}
            <div id="it-tracks" className="container-custom py-16 md:py-20 scroll-mt-20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block">
                            Career Programs &amp; Launch Pricing
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-display">
                            Specialized Tracks
                        </h2>
                        <p className="text-slate-600 mt-2 text-base max-w-2xl">
                            Compare durations, full module curricula, and launch fees across all {rawCourses.length} tracks — with a <strong className="text-slate-900">separate batch for Non-IT to IT people</strong>.
                        </p>
                    </div>

                    <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 flex gap-1.5 flex-shrink-0">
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
                        >
                            {/* Interactive Filter, Search & View Toggle Toolbar */}
                            <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 mb-8 shadow-sm space-y-4">
                                <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
                                    {/* Search */}
                                    <div className="relative flex-1 max-w-xl">
                                        <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder="Search course, skill, or role (e.g. Fabric, Azure, React, Power BI...)"
                                            className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                                        />
                                        {searchQuery && (
                                            <button
                                                type="button"
                                                onClick={() => setSearchQuery('')}
                                                aria-label="Clear search"
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                            >
                                                <X size={15} />
                                            </button>
                                        )}
                                    </div>

                                    {/* View Switcher */}
                                    <div className="flex items-center justify-between sm:justify-end gap-3">
                                        <span className="text-xs font-semibold text-slate-500">
                                            Showing <strong className="text-slate-900">{filteredCourses.length}</strong> of {rawCourses.length}
                                        </span>
                                        <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200/80">
                                            <button
                                                type="button"
                                                onClick={() => setViewMode('grid')}
                                                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${viewMode === 'grid' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                                            >
                                                <LayoutGrid size={14} /> Detailed Cards
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setViewMode('table')}
                                                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${viewMode === 'table' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                                            >
                                                <TableProperties size={14} /> Fee Schedule
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Category Filter Pills */}
                                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                                    {COURSE_CATEGORIES.map((category) => {
                                        const isActive = activeCategory === category;
                                        return (
                                            <button
                                                key={category}
                                                type="button"
                                                onClick={() => setActiveCategory(category)}
                                                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer border ${isActive ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                                            >
                                                <span>{category}</span>
                                                <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>
                                                    {categoryCounts[category] ?? 0}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {filteredCourses.length === 0 ? (
                                <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-sm">
                                    <p className="text-slate-700 font-semibold text-lg mb-2">No courses matched "{searchQuery}"</p>
                                    <p className="text-slate-500 text-sm mb-6">Try searching another keyword or reset category filters.</p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setActiveCategory('All');
                                            setSearchQuery('');
                                        }}
                                        className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
                                    >
                                        Reset Filters
                                    </button>
                                </div>
                            ) : viewMode === 'table' ? (
                                /* ── FEE & DURATION SCHEDULE TABLE VIEW ─────────────── */
                                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                                                    <th className="py-4 px-5 font-semibold">Course Program</th>
                                                    <th className="py-4 px-5 font-semibold">Duration &amp; Batch</th>
                                                    <th className="py-4 px-5 font-semibold">Target Role &amp; Level</th>
                                                    <th className="py-4 px-5 font-semibold">Launch Fee</th>
                                                    <th className="py-4 px-5 font-semibold text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100 text-sm">
                                                {filteredCourses.map((course) => (
                                                    <tr key={course.id} className="hover:bg-blue-50/40 transition-colors">
                                                        <td className="py-4 px-5">
                                                            <div className="font-bold text-slate-900">{course.title}</div>
                                                            <div className="text-xs text-slate-500 mt-0.5">{course.subtitle}</div>
                                                            <div className="flex flex-wrap gap-1 mt-2">
                                                                {course.tech.slice(0, 4).map((t) => (
                                                                    <span key={t} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold">
                                                                        {t}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-5 whitespace-nowrap">
                                                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-semibold text-xs border border-blue-100">
                                                                <Clock size={12} /> {course.duration}
                                                            </div>
                                                            <div className="text-[11px] text-slate-500 mt-1.5">{course.projectsCount}</div>
                                                        </td>
                                                        <td className="py-4 px-5">
                                                            <div className="font-semibold text-slate-800">{course.targetRole}</div>
                                                            <div className="text-xs text-slate-500 mt-0.5">{course.level} • {course.salaryRange}</div>
                                                        </td>
                                                        <td className="py-4 px-5 whitespace-nowrap">
                                                            <div className={`text-lg font-extrabold font-sans ${course.isTest ? 'text-amber-600' : 'text-emerald-700'}`}>
                                                                ₹{formatInr(course.priceInr)}
                                                            </div>
                                                            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                                                                {course.isTest ? 'Test Fee' : 'Launch Fee'}
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-5 text-right whitespace-nowrap">
                                                            <div className="inline-flex items-center gap-2">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setSelectedCourseModal(course)}
                                                                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 hover:border-blue-400 hover:text-blue-600 text-xs font-semibold transition-colors cursor-pointer"
                                                                >
                                                                    Roadmap
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleDirectCheckout(course)}
                                                                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                                                                >
                                                                    <CreditCard size={13} /> Enroll
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ) : (
                                /* ── RICH DETAILED CARDS GRID ───────────────────────── */
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
                                    {filteredCourses.map((course) => (
                                        <motion.div
                                            key={course.id}
                                            layout
                                            initial={{ opacity: 0, y: 16 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/90 flex flex-col transition-all duration-300 hover:shadow-xl hover:border-blue-300 group"
                                        >
                                            {/* Card Visual Top */}
                                            <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
                                                <img
                                                    src={course.image}
                                                    onError={(e) => {
                                                        e.currentTarget.src = '/images/it/cloud-devops.png';
                                                    }}
                                                    alt={course.title}
                                                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-black/25" />

                                                {/* Top Badges */}
                                                <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        <span className="px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[11px] font-bold text-slate-900 shadow-sm">
                                                            {course.category}
                                                        </span>
                                                        <span className="px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-md text-[11px] font-semibold text-slate-100 border border-white/15">
                                                            {course.level}
                                                        </span>
                                                    </div>
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600/95 backdrop-blur-md text-[11px] font-bold text-white shadow-sm">
                                                        <Clock size={12} /> {course.duration}
                                                    </span>
                                                </div>

                                                {/* Bottom Image Strip */}
                                                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
                                                    <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
                                                        <Star size={13} fill="currentColor" />
                                                        <span className="text-white">{course.rating}</span>
                                                        <span className="text-slate-300 font-normal">({course.reviews} learners)</span>
                                                    </div>
                                                    <span className="text-[11px] font-semibold text-sky-300 bg-slate-950/70 px-2.5 py-1 rounded-md border border-white/10 truncate max-w-[55%]">
                                                        Role: {course.targetRole}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Card Body */}
                                            <div className="p-6 flex-1 flex flex-col">
                                                <div className="mb-4">
                                                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display leading-snug group-hover:text-blue-700 transition-colors">
                                                        {course.title}
                                                    </h3>
                                                    <p className="text-xs font-semibold text-blue-600 mt-1">
                                                        {course.subtitle}
                                                    </p>
                                                    <p className="text-slate-600 text-sm leading-relaxed mt-3">
                                                        {course.overview}
                                                    </p>
                                                </div>

                                                {/* Structured 4-Cell Spec Grid */}
                                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 mb-4">
                                                    <div>
                                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Duration</div>
                                                        <div className="font-bold text-slate-900 text-xs sm:text-sm mt-0.5">{course.duration}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Est. CTC</div>
                                                        <div className="font-bold text-slate-900 text-xs sm:text-sm mt-0.5">{course.salaryRange}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hands-On</div>
                                                        <div className="font-bold text-slate-900 text-xs sm:text-sm mt-0.5">{course.projectsCount}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Curriculum</div>
                                                        <div className="font-bold text-blue-700 text-xs sm:text-sm mt-0.5">{course.modules.length} Modules</div>
                                                    </div>
                                                </div>

                                                {/* Tech Stack Pills */}
                                                <div className="flex flex-wrap gap-1.5 mb-4">
                                                    {course.tech.map((t) => (
                                                        <span key={t} className="px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-200/70 text-[11px] font-semibold rounded-lg">
                                                            {t}
                                                        </span>
                                                    ))}
                                                </div>

                                                {/* Curriculum Modules Snapshot + Key Highlights */}
                                                <div className="bg-blue-50/45 border border-blue-100 rounded-2xl p-4 mb-5 space-y-3">
                                                    <div className="flex items-center justify-between text-[11px] font-bold text-blue-800 uppercase tracking-wider">
                                                        <span className="flex items-center gap-1.5">
                                                            <GraduationCap size={14} className="text-blue-600" /> Roadmap Phases &amp; Deliverables
                                                        </span>
                                                        <span className="text-slate-500 font-semibold normal-case">{course.schedule}</span>
                                                    </div>

                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                                        {course.modules.map((mod, mIdx) => (
                                                            <div key={mod.title} className="bg-white/90 px-2.5 py-1.5 rounded-lg border border-blue-100/80 text-xs text-slate-700 flex items-center gap-2">
                                                                <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 font-bold text-[10px] flex items-center justify-center flex-shrink-0">
                                                                    {mIdx + 1}
                                                                </span>
                                                                <span className="font-semibold truncate">{mod.title}</span>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <ul className="space-y-1.5 pt-1">
                                                        {course.highlights.slice(0, 3).map((item) => (
                                                            <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                                                                <CheckCircle size={13} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Card Pricing & CTA Footer */}
                                                <div className="mt-auto pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                                                    <div>
                                                        <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${course.isTest ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-emerald-700 bg-emerald-50 border-emerald-200'}`}>
                                                            {course.isTest ? 'Payment Test Mode' : 'Launch Offer Fee'}
                                                        </span>
                                                        <div className="flex items-baseline gap-2 mt-1">
                                                            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-sans">
                                                                ₹{formatInr(course.priceInr)}
                                                            </span>
                                                            <span className="text-xs text-slate-500 font-medium">
                                                                / {course.duration}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => setSelectedCourseModal(course)}
                                                            className="px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm border border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-all flex items-center gap-1.5 cursor-pointer"
                                                        >
                                                            <BookOpen size={14} /> Full Roadmap
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDirectCheckout(course)}
                                                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                                                        >
                                                            <CreditCard size={14} /> Enroll • ₹{formatInr(course.priceInr)}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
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

            {/* Our IT Students Showcase */}
            <section className="py-20 bg-white border-t border-slate-200">
                <div className="container-custom">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block">
                            Our Students
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-3">
                            Meet Our IT Learners
                        </h2>
                        <p className="text-slate-600 text-base">
                            Aspiring engineers and professionals training across Full Stack, Cloud, Data Science, and AI cohorts.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                        {[
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.40 PM.jpeg',
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.40 PM (1).jpeg',
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.40 PM (2).jpeg',
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.40 PM (3).jpeg',
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.41 PM.jpeg',
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.41 PM (1).jpeg',
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.41 PM (2).jpeg',
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.41 PM (3).jpeg',
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.41 PM (4).jpeg',
                            '/IT/WhatsApp Image 2026-12-03 at 11.00.41 PM (5).jpeg',
                        ].map((src, idx) => (
                            <motion.div
                                key={src}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.04 }}
                                className="group rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
                            >
                                <div className="aspect-[3/4] overflow-hidden">
                                    <img
                                        src={src}
                                        alt={`IT Course Student ${idx + 1}`}
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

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
                            href="tel:+919441809692"
                            className="inline-flex items-center gap-3 text-3xl md:text-5xl font-bold text-slate-900 hover:text-blue-600 transition-colors font-sans tracking-tight"
                        >
                            <Phone size={28} className="text-blue-600" /> +91 94418 09692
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

            {/* Rich Course Details & Syllabus Modal */}
            <AnimatePresence>
                {selectedCourseModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[90] flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/70"
                        onClick={() => setSelectedCourseModal(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 18 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 18 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 max-h-[90vh] flex flex-col"
                        >
                            {/* Modal Header Banner */}
                            <div className="relative bg-gradient-to-r from-slate-50 via-blue-50/80 to-indigo-50/70 border-b border-slate-200 text-slate-900 p-6 sm:p-8 flex-shrink-0">
                                <button
                                    type="button"
                                    onClick={() => setSelectedCourseModal(null)}
                                    aria-label="Close syllabus modal"
                                    className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                                >
                                    <X size={18} />
                                </button>

                                <div className="flex flex-wrap items-center gap-2 mb-3 pr-10">
                                    <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold">
                                        {selectedCourseModal.category}
                                    </span>
                                    <span className="px-2.5 py-1 rounded-lg bg-white text-slate-700 border border-slate-200 text-xs font-semibold">
                                        {selectedCourseModal.duration}
                                    </span>
                                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                                        Launch Fee: ₹{formatInr(selectedCourseModal.priceInr)}
                                    </span>
                                </div>

                                <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
                                    {selectedCourseModal.title}
                                </h3>
                                <p className="text-blue-700 text-sm font-medium mt-1">
                                    {selectedCourseModal.subtitle}
                                </p>
                            </div>

                            {/* Modal Scrollable Body */}
                            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                    {selectedCourseModal.overview}
                                </p>

                                {/* Key Facts Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-4">
                                    <div className="flex items-start gap-2.5">
                                        <Clock size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Duration</div>
                                            <div className="text-xs sm:text-sm font-bold text-slate-900">{selectedCourseModal.duration}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-2.5">
                                        <TrendingUp size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Salary Range</div>
                                            <div className="text-xs sm:text-sm font-bold text-slate-900">{selectedCourseModal.salaryRange}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-2.5">
                                        <Laptop size={16} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Target Role</div>
                                            <div className="text-xs sm:text-sm font-bold text-slate-900">{selectedCourseModal.targetRole}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-2.5">
                                        <Calendar size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Hands-On</div>
                                            <div className="text-xs sm:text-sm font-bold text-slate-900">{selectedCourseModal.projectsCount}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Step-by-Step Visual Learning Roadmap */}
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                                        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                                            <BookOpen size={16} className="text-blue-600" /> Complete Learning Roadmap &amp; Syllabus
                                        </h4>
                                        <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                                            {selectedCourseModal.modules.length} Structured Phases
                                        </span>
                                    </div>

                                    <div className="relative border-l-2 border-blue-200 ml-3.5 pl-6 space-y-6">
                                        {selectedCourseModal.modules.map((mod, idx) => (
                                            <div key={mod.title} className="relative">
                                                <span className="absolute -left-[35px] top-1 w-6 h-6 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center shadow-sm ring-4 ring-white">
                                                    {idx + 1}
                                                </span>

                                                <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-blue-200 transition-colors space-y-3">
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-md">
                                                                {mod.phase || `Phase 0${idx + 1}`}
                                                            </span>
                                                            <h5 className="font-bold text-slate-900 text-sm sm:text-base">{mod.title}</h5>
                                                        </div>
                                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                                                            <Clock size={12} className="text-blue-600" /> {mod.duration}
                                                        </span>
                                                    </div>

                                                    {mod.goal && (
                                                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                                            <strong className="text-slate-800">Milestone Goal:</strong> {mod.goal}
                                                        </p>
                                                    )}

                                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                                        {mod.topics.map((topic) => (
                                                            <li key={topic} className="text-xs text-slate-700 flex items-start gap-2 bg-white px-3 py-2 rounded-xl border border-slate-100">
                                                                <ShieldCheck size={13} className="text-blue-600 mt-0.5 flex-shrink-0" />
                                                                <span>{topic}</span>
                                                            </li>
                                                        ))}
                                                    </ul>

                                                    {(mod.handsOn || (mod.tools && mod.tools.length > 0)) && (
                                                        <div className="pt-2 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                                            {mod.handsOn && (
                                                                <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                                                                    <Laptop size={13} className="text-emerald-600 flex-shrink-0" />
                                                                    <span>{mod.handsOn}</span>
                                                                </div>
                                                            )}
                                                            {mod.tools && mod.tools.length > 0 && (
                                                                <div className="flex flex-wrap gap-1">
                                                                    {mod.tools.map((tool) => (
                                                                        <span key={tool} className="px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700 text-[10px] font-bold">
                                                                            {tool}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Prerequisites, Schedule & Outcomes */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2.5">
                                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
                                            <Sparkles size={14} /> Program Highlights
                                        </div>
                                        <ul className="space-y-2">
                                            {selectedCourseModal.highlights.map((h) => (
                                                <li key={h} className="flex items-start gap-2 text-xs text-slate-200">
                                                    <CheckCircle size={13} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                                                    <span>{h}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-3 text-xs">
                                        <div>
                                            <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Training Mode &amp; Schedule</div>
                                            <div className="font-semibold text-slate-800 mt-0.5">
                                                {selectedCourseModal.mode} • {selectedCourseModal.schedule}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Who Can Join</div>
                                            <div className="text-slate-600 mt-0.5">{selectedCourseModal.prerequisites}</div>
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Certification</div>
                                            <div className="font-semibold text-blue-700 mt-0.5">{selectedCourseModal.certification}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Modal Footer Actions */}
                            <div className="p-5 sm:px-8 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4 flex-shrink-0">
                                <div>
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Launch Fee</div>
                                    <div className="text-2xl font-extrabold text-slate-900 font-sans">
                                        ₹{formatInr(selectedCourseModal.priceInr)}
                                        <span className="text-xs font-medium text-slate-500 ml-2">({selectedCourseModal.duration})</span>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedCourseModal(null);
                                            openEnrollment();
                                        }}
                                        className="px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 font-semibold text-sm transition-colors cursor-pointer"
                                    >
                                        Free Counselling
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDirectCheckout(selectedCourseModal)}
                                        className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md flex items-center gap-2 transition-colors cursor-pointer"
                                    >
                                        <CreditCard size={16} /> Enroll &amp; Pay ₹{formatInr(selectedCourseModal.priceInr)}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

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
    ...rawCourses.map((c) => c.title),
    'Other',
];

const EnrollmentForm = ({ onClose }) => {
    const { user } = useUI();
    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        course: '',
        experience: '',
        preferredDate: '',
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

        const whatsappMessage = `🎓 *NEW IT TRAINING APPLICATION*\n━━━━━━━━━━━━━━━━━━━━━━\n👤 *Name:* ${form.name}\n📧 *Email:* ${form.email}\n📞 *Phone:* ${form.phone}\n📚 *Course:* ${form.course}\n🎓 *Experience:* ${form.experience || 'Not Specified'}\n📅 *Preferred Date:* ${form.preferredDate || 'Flexible'}\n🎯 *Goals:* ${form.message || 'Not Specified'}\n━━━━━━━━━━━━━━━━━━━━━━\n_Sent securely from Sri Kanishka Platform_`;
        const whatsappUrl = `https://api.whatsapp.com/send?phone=919441809692&text=${encodeURIComponent(whatsappMessage)}`;

        try {
            fetch('/api/send-enquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    formType: 'IT Career Counselling',
                    subject: `IT Career Counselling — ${form.course || 'General'} (${form.name})`,
                    replyTo: form.email,
                    fields: form,
                }),
            }).catch(() => {});

            const res = await api.post('/it-training/enquiry', form, { timeout: 6000 });
            if (res.data?.success) {
                setSuccess('Success! Our counselor will call you within 24 hours.');
            } else {
                setSuccess('Application received! Redirecting to WhatsApp counselor desk...');
            }
        } catch {
            // Backend API may be offline in static/dev mode — still complete via WhatsApp desk
            setSuccess('Application submitted! Opening WhatsApp to connect with our counselor.');
        } finally {
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
            setForm({
                name: user?.name || '',
                email: user?.email || '',
                phone: user?.phone || '',
                course: '',
                experience: '',
                preferredDate: '',
                message: ''
            });
            setLoading(false);
            setTimeout(() => {
                if (onClose) onClose();
            }, 3000);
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Experience Level</label>
                        <select name="experience" value={form.experience} onChange={handleChange} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium appearance-none">
                            <option value="">Choose Level</option>
                            <option value="Non-IT to IT Beginner">Non-IT to IT Beginner (Separate Batch)</option>
                            <option value="Beginner">Student / New Graduate</option>
                            <option value="Intermediate">1-3 Years Experience</option>
                            <option value="Advanced">3+ Years Experience (Senior Role)</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Preferred Call Date</label>
                        <input
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            name="preferredDate"
                            value={form.preferredDate}
                            onChange={handleChange}
                            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium"
                        />
                    </div>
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
