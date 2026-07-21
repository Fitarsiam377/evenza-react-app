import React from 'react';
import { FaPinterest, FaXTwitter, FaFacebookF, FaInstagram, FaPaperPlane, FaBell, FaBolt } from 'react-icons/fa6';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-b from-[#180f3d] via-[#120b2e] to-[#0a061c] text-white pt-16 pb-8 overflow-hidden relative border-t border-white/5">
            <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-14 border-b border-white/10">
                    <h2 className="text-3xl md:text-4xl font-bold leading-tight max-w-lg">
                        Join our newsletter for event <br className="hidden sm:inline" />
                        important announcement
                    </h2>

                    <div className="w-full lg:max-w-md">
                        <div className="flex items-center gap-2.5 text-xs text-slate-300 mb-3">
                            <FaBell className="text-purple-400 text-sm" />
                            <span>Stay informed with instant updates delivered straight to your inbox.</span>
                        </div>

                        <form onSubmit={(e) => e.preventDefault()} className="flex items-center bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-1.5 focus-within:border-purple-400 transition-all">
                            <input 
                                type="email" 
                                placeholder="Your Email Address..." 
                                className="w-full bg-transparent px-4 text-sm text-white placeholder-slate-400 outline-none"
                            />
                            <button 
                                type="submit" 
                                aria-label="Subscribe"
                                className="bg-[#7c5dfa] hover:bg-[#6c4ce8] text-white p-3 rounded-xl transition-all shadow-md flex items-center justify-center shrink-0"
                            >
                                <FaPaperPlane className="text-sm" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/10">
                    <div className="lg:col-span-4 space-y-5">
                        <div className="flex items-center gap-3 cursor-pointer">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-900/50">
                                <FaBolt className="text-white text-base" />
                            </div>
                            <span className="text-2xl font-bold tracking-wide">
                                Evenza<span className="text-purple-400">.</span>
                            </span>
                        </div>

                        <p className="text-slate-300 text-sm leading-relaxed max-w-sm font-light">
                            Experience a world-class conference designed to inspire innovation, empower professionals, and connect leaders from around the globe.
                        </p>

                        <div className="flex items-center gap-3 pt-2">
                            <a href="#pinterest" aria-label="Pinterest" className="w-9 h-9 rounded-full border border-white/20 hover:border-purple-400 flex items-center justify-center text-slate-300 hover:text-white transition-all hover:bg-white/5">
                                <FaPinterest className="text-base" />
                            </a>
                            <a href="#twitter" aria-label="Twitter" className="w-9 h-9 rounded-full border border-white/20 hover:border-purple-400 flex items-center justify-center text-slate-300 hover:text-white transition-all hover:bg-white/5">
                                <FaXTwitter className="text-base" />
                            </a>
                            <a href="#facebook" aria-label="Facebook" className="w-9 h-9 rounded-full border border-white/20 hover:border-purple-400 flex items-center justify-center text-slate-300 hover:text-white transition-all hover:bg-white/5">
                                <FaFacebookF className="text-base" />
                            </a>
                            <a href="#instagram" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/20 hover:border-purple-400 flex items-center justify-center text-slate-300 hover:text-white transition-all hover:bg-white/5">
                                <FaInstagram className="text-base" />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        <h3 className="text-base font-semibold text-white">Quick Links</h3>
                        <ul className="space-y-2.5 text-sm text-slate-300">
                            <li><a href="#home" className="hover:text-purple-400 transition-colors">Home</a></li>
                            <li><a href="#about" className="hover:text-purple-400 transition-colors">About Us</a></li>
                            <li><a href="#speakers" className="hover:text-purple-400 transition-colors">Speakers</a></li>
                            <li><a href="#events" className="hover:text-purple-400 transition-colors">Events</a></li>
                            <li><a href="#contact" className="hover:text-purple-400 transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3 space-y-4">
                        <h3 className="text-base font-semibold text-white">Schedules</h3>
                        <ul className="space-y-2.5 text-sm text-slate-300">
                            <li><a href="#management" className="hover:text-purple-400 transition-colors">Event Management</a></li>
                            <li><a href="#streaming" className="hover:text-purple-400 transition-colors">Live Streaming</a></li>
                            <li><a href="#setup" className="hover:text-purple-400 transition-colors">Virtual Event Setup</a></li>
                            <li><a href="#keynote" className="hover:text-purple-400 transition-colors">Keynote Sessions</a></li>
                            <li><a href="#networking" className="hover:text-purple-400 transition-colors">Networking Programs</a></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3 space-y-4">
                        <h3 className="text-base font-semibold text-white">Get In Touch</h3>
                        <div className="space-y-3 text-sm text-slate-300">
                            <p className="hover:text-purple-400 transition-colors cursor-pointer">+00 123 456 789</p>
                            <p className="hover:text-purple-400 transition-colors cursor-pointer">support@domainname.com</p>

                            <div className="border-t border-white/10 pt-3">
                                <p className="leading-relaxed font-light text-slate-400">
                                    45/2 Central Business Innovation <br />
                                    Near International Trade Tower
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 text-center text-xs text-slate-400 font-light">
                    Copyright © 2025 All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;