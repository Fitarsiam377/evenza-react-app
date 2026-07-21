import React, { useState, useEffect } from 'react';
import h1 from '../assets/Background-image.png';
import speaker1 from '../assets/speaker1.png';
import speaker2 from '../assets/speaker2-CLww-OOz.png';
import speaker3 from '../assets/speaker3-DBUmmcfs.png';
import Navbar from './Navbar';
import { FaPlay, FaAsterisk } from 'react-icons/fa6';

const Hero = () => {
    const [timeLeft, setTimeLeft] = useState(
        202 * 86400 + 8 * 3600 + 13 * 60 + 14
    );

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const days = Math.floor(timeLeft / (3600 * 24));
    const hours = Math.floor((timeLeft % (3600 * 24)) / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;

    const formatTime = (num) => String(num).padStart(2, '0');

    return (
        <div className="relative w-full min-h-screen bg-[#0b071e] text-white flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img 
                    src={h1} 
                    alt="Hero Conference Audience" 
                    className="w-full h-full object-cover"
                />
            </div>
            <Navbar />
            <div className="relative z-10 max-w-5xl mx-auto px-6 pt-36 pb-16 text-center flex flex-col items-center justify-center flex-grow">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-8 shadow-inner">
                    <div className="flex -space-x-2">
                        <img className="w-6 h-6 rounded-full border border-purple-400 object-cover" src={speaker1} alt="User 1" />
                        <img className="w-6 h-6 rounded-full border border-purple-400 object-cover" src={speaker2} alt="User 2" />
                        <img className="w-6 h-6 rounded-full border border-purple-400 object-cover" src={speaker3} alt="User 3" />
                    </div>
                    <span className="text-xs font-medium text-slate-200">Ideas that spark change.</span>
                </div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.15] mb-6">
                    Connecting Minds to Shape <br className="hidden md:inline" />
                    Tomorrow's Big Ideas
                </h1>
                <p className="text-slate-300 text-sm md:text-base max-w-2xl leading-relaxed mb-8 font-light">
                    Experience a powerful gathering of visionaries, creators, and industry experts united by one goal—exchanging ideas that spark growth, innovation, and meaningful change.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
                    <button className="bg-[#7c5dfa] hover:bg-[#6c4ce8] text-white font-medium px-7 py-3 rounded-full text-sm transition-all shadow-lg shadow-purple-600/30">
                        Explore Schedule
                    </button>
                    <button className="flex items-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-3 rounded-full text-sm backdrop-blur-md border border-white/15 transition-all">
                        <div className="w-6 h-6 rounded-full bg-[#7c5dfa] flex items-center justify-center">
                            <FaPlay className="text-[10px] text-white ml-0.5" />
                        </div>
                        <span>Watch Video</span>
                    </button>
                </div>
                <p className="text-xs md:text-sm font-medium tracking-wide text-slate-300 mb-5">
                    Upcoming Speaker Reveal - Don't Miss Out
                </p>
                <div className="grid grid-cols-4 gap-3 md:gap-5 w-full max-w-lg">
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl py-4 px-2 text-center shadow-lg">
                        <span className="block text-2xl md:text-4xl font-bold text-white mb-1">{days}</span>
                        <span className="text-[11px] md:text-xs text-slate-400 font-medium">Days</span>
                    </div>
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl py-4 px-2 text-center shadow-lg">
                        <span className="block text-2xl md:text-4xl font-bold text-white mb-1">{formatTime(hours)}</span>
                        <span className="text-[11px] md:text-xs text-slate-400 font-medium">Hours</span>
                    </div>
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl py-4 px-2 text-center shadow-lg">
                        <span className="block text-2xl md:text-4xl font-bold text-white mb-1">{formatTime(minutes)}</span>
                        <span className="text-[11px] md:text-xs text-slate-400 font-medium">Minutes</span>
                    </div>
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl py-4 px-2 text-center shadow-lg">
                        <span className="block text-2xl md:text-4xl font-bold text-white mb-1">{formatTime(seconds)}</span>
                        <span className="text-[11px] md:text-xs text-slate-400 font-medium">Seconds</span>
                    </div>
                </div>
            </div>
            <div className="relative z-10 w-full bg-[#7c5dfa] text-white py-3.5 overflow-hidden whitespace-nowrap">
                <div className="flex items-center gap-8 text-sm md:text-base font-semibold tracking-wide justify-around">
                    <span className="flex items-center gap-2">
                        <FaAsterisk className="text-white text-xs" /> Latest Updates
                    </span>
                    <span className="flex items-center gap-2">
                        <FaAsterisk className="text-white text-xs" /> New Announcements
                    </span>
                    <span className="flex items-center gap-2">
                        <FaAsterisk className="text-white text-xs" /> Workshop Alerts
                    </span>
                    <span className="flex items-center gap-2">
                        <FaAsterisk className="text-white text-xs" /> Live Notices
                    </span>
                    <span className="flex items-center gap-2">
                        <FaAsterisk className="text-white text-xs" /> Event Countdown
                    </span>
                    <span className="hidden lg:flex items-center gap-2">
                        <FaAsterisk className="text-white text-xs" /> Workshop Alerts
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Hero;