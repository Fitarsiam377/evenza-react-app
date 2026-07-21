import React from 'react';
import { FaBolt, FaChevronDown } from 'react-icons/fa6';

const Navbar = () => {
    return (
        <header className="absolute top-0 left-0 w-full z-50 border-b border-white/10 bg-slate-950/30 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-white">
                <div className="flex items-center gap-3 cursor-pointer">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-900/50">
                        <FaBolt className="text-white text-base" />
                    </div>
                    <span className="text-2xl font-bold tracking-wide">
                        Evenza<span className="text-purple-400">.</span>
                    </span>
                </div>

                <ul className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-200">
                    <li className="flex items-center gap-1.5 hover:text-white cursor-pointer transition-colors">
                        Home 
                        <FaChevronDown className="text-xs text-slate-400" />
                    </li>
                    <li className="hover:text-white cursor-pointer transition-colors"><a href="#about">About Us</a></li>
                    <li className="hover:text-white cursor-pointer transition-colors"><a href="#schedule">Schedule</a></li>
                    <li className="hover:text-white cursor-pointer transition-colors"><a href="#blog">Blog</a></li>
                    <li className="flex items-center gap-1.5 hover:text-white cursor-pointer transition-colors">
                        Pages 
                        <FaChevronDown className="text-xs text-slate-400" />
                    </li>
                    <li className="hover:text-white cursor-pointer transition-colors"><a href="#contact">Contact Us</a></li>
                </ul>
                <div>
                    <a 
                        href="#join" 
                        className="bg-[#7c5dfa] hover:bg-[#6c4ce8] text-white font-medium text-sm px-6 py-2.5 rounded-full transition-all shadow-lg shadow-purple-600/30"
                    >
                        Join The Conference
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Navbar;