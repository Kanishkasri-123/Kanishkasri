import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, X } from 'lucide-react';
import api from '../api/client';
import { UIContext } from './useUI';

export const UIProvider = ({ children }) => {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [serviceModal, setServiceModal] = useState({
        isOpen: false,
        type: null,
        title: '',
        isLoginMode: false,
        payload: null
    });

    const [toast, setToast] = useState({ isOpen: false, message: '', type: 'success' });
    const toastTimerRef = useRef(null);

    const [token, setToken] = useState(() => sessionStorage.getItem('token'));
    const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(sessionStorage.getItem('token')));
    const [user, setUser] = useState(null);

    const [matToken, setMatToken] = useState(() => sessionStorage.getItem('matToken'));
    const [matrimonyProfile, setMatrimonyProfile] = useState(null);

    useEffect(() => {
        const storedToken = sessionStorage.getItem('token');
        const storedMatToken = sessionStorage.getItem('matToken');

        if (storedToken) {
            api.get('/auth/me', { headers: { Authorization: `Bearer ${storedToken}` } })
                .then((res) => {
                    if (res.data.success) setUser(res.data.data.user);
                })
                .catch(() => {});
        }

        if (storedMatToken) {
            api.get('/matrimony/me', { headers: { Authorization: `Bearer ${storedMatToken}` } })
                .then((res) => {
                    if (res.data.success) setMatrimonyProfile(res.data.data.profile);
                })
                .catch(() => {});
        }

        return () => {
            if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        };
    }, []);

    const closeToast = useCallback(() => {
        setToast((prev) => ({ ...prev, isOpen: false }));
    }, []);

    const showToast = useCallback((message, type = 'success') => {
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        setToast({ isOpen: true, message, type });
        toastTimerRef.current = setTimeout(() => {
            setToast({ isOpen: false, message: '', type: 'success' });
        }, 4000);
    }, []);

    const loginUser = useCallback((newToken, userData) => {
        setToken(newToken);
        setUser(userData);
        setIsLoggedIn(true);
        sessionStorage.setItem('token', newToken);
    }, []);

    const logoutUser = useCallback(() => {
        setIsLoggedIn(false);
        setUser(null);
        setToken(null);
        sessionStorage.removeItem('token');
        showToast('Successfully logged out from Global Account', 'success');
    }, [showToast]);

    const matrimonyLoginUser = useCallback((profileData, jwtToken) => {
        setMatrimonyProfile(profileData);
        setMatToken(jwtToken);
        sessionStorage.setItem('matToken', jwtToken);
    }, []);

    const matrimonyLogoutUser = useCallback(() => {
        setMatrimonyProfile(null);
        setMatToken(null);
        sessionStorage.removeItem('matToken');
        showToast('Logged out of Matrimony Dashboard', 'success');
    }, [showToast]);

    const openLogin = useCallback(() => setIsLoginOpen(true), []);
    const closeLogin = useCallback(() => setIsLoginOpen(false), []);

    const openProfile = useCallback(() => setIsProfileOpen(true), []);
    const closeProfile = useCallback(() => setIsProfileOpen(false), []);

    const toggleMobileMenu = useCallback(() => setIsMobileMenuOpen((prev) => !prev), []);
    const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

    const openServiceModal = useCallback((type, title, isLoginMode = false, payload = null) => {
        setServiceModal({ isOpen: true, type, title, isLoginMode, payload });
    }, []);

    const closeServiceModal = useCallback(() => {
        setServiceModal({ isOpen: false, type: null, title: '', isLoginMode: false, payload: null });
    }, []);

    const value = useMemo(() => ({
        isLoginOpen, openLogin, closeLogin,
        isProfileOpen, openProfile, closeProfile,
        isMobileMenuOpen, toggleMobileMenu, closeMobileMenu,
        serviceModal, openServiceModal, closeServiceModal,
        user, token, isLoggedIn, loginUser, logoutUser,
        matrimonyProfile, setMatrimonyProfile,
        matToken, matrimonyLoginUser, matrimonyLogoutUser,
        showToast
    }), [
        isLoginOpen, openLogin, closeLogin,
        isProfileOpen, openProfile, closeProfile,
        isMobileMenuOpen, toggleMobileMenu, closeMobileMenu,
        serviceModal, openServiceModal, closeServiceModal,
        user, token, isLoggedIn, loginUser, logoutUser,
        matrimonyProfile, matToken, matrimonyLoginUser, matrimonyLogoutUser,
        showToast
    ]);

    return (
        <UIContext.Provider value={value}>
            {children}

            <AnimatePresence>
                {toast.isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 20, scale: 1 }}
                        exit={{ opacity: 0, y: -50, scale: 0.9 }}
                        className="fixed top-0 left-1/2 -translate-x-1/2 z-[100] flex items-center p-4 min-w-[320px] bg-white rounded-xl shadow-2xl border border-gray-100"
                    >
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${toast.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                            {toast.type === 'success' ? <CheckCircle size={24} /> : <XCircle size={24} />}
                        </div>
                        <div className="ml-4 flex-1">
                            <p className="text-sm font-bold text-gray-900">{toast.type === 'success' ? 'Success' : 'Error'}</p>
                            <p className="text-sm text-gray-500">{toast.message}</p>
                        </div>
                        <button type="button" onClick={closeToast} aria-label="Close notification" className="ml-4 text-gray-400 hover:text-gray-600">
                            <X size={16} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </UIContext.Provider>
    );
};
