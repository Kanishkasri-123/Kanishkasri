import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Compass } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-[75vh] flex items-center justify-center px-6 py-20">
            <div className="bg-white/95 backdrop-blur-md rounded-[2.5rem] p-10 md:p-16 max-w-xl w-full text-center shadow-2xl border border-gold-100">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-50 text-gold-600 flex items-center justify-center border border-gold-200">
                    <Compass size={36} />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-600 block mb-3">
                    404 • Page Not Found
                </span>
                <h1 className="text-3xl md:text-5xl font-bold font-display text-gray-900 mb-4">
                    Lost Your Way?
                </h1>
                <p className="text-gray-600 mb-8 leading-relaxed">
                    The page you are looking for does not exist or may have been moved. Explore our services or head back to the homepage.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/" className="btn-primary flex items-center justify-center gap-2">
                        <Home size={18} />
                        Go Home
                    </Link>
                    <Link to="/services" className="btn-secondary flex items-center justify-center gap-2">
                        Explore Services
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;

