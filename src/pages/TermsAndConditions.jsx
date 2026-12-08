import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowLeft } from 'lucide-react';
import { TERMS_CONDITIONS_TEXT } from '../data/legalDocs';

const TermsAndConditions = () => {
    const paragraphs = TERMS_CONDITIONS_TEXT.split(/\r?\n\r?\n+/).filter(Boolean);

    return (
        <div className="min-h-screen pt-32 pb-24">
            <div className="container-custom max-w-4xl">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm font-bold text-gold-700 hover:text-gold-800 mb-6"
                >
                    <ArrowLeft size={16} /> Back to Home
                </Link>

                <div className="bg-white/95 backdrop-blur-sm rounded-[2rem] shadow-xl border border-gold-100 p-8 md:p-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-50 border border-gold-200 text-gold-700 text-xs font-bold uppercase tracking-widest mb-4">
                        <FileText size={14} /> Legal Agreement
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold font-display text-gray-900 mb-8">
                        Terms &amp; Conditions
                    </h1>

                    <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
                        {paragraphs.map((para, idx) => (
                            <p key={idx} className="whitespace-pre-line">
                                {para}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;
