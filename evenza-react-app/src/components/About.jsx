import React, { useState } from 'react';
import aboutImg from '../assets/about-NC2MOtL1.png';
import { FaCalendarDays, FaEye, FaPhone } from 'react-icons/fa6';

const About = () => {
    const [activeTab, setActiveTab] = useState('vision');

    const tabContent = {
        mission: 'Our mission is to empower professionals by providing cutting-edge knowledge, fostering meaningful connections, and driving industry innovation through impactful events.',
        vision: 'Our vision is to build a global community where collaboration fuels innovation we aim encourage fresh thinking, spark inspiring dialogues, and create a space.',
        goal: 'Our goal is to bring together top leaders and visionaries to host immersive keynote sessions, workshops, and networking opportunities that deliver actionable insights.'
    };

    return (
        <section id="about" className="py-24 bg-white text-slate-800 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    
                    <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
                        <div className="relative w-full max-w-md lg:max-w-lg rounded-3xl overflow-hidden shadow-2xl">
                            <img 
                                src={aboutImg} 
                                alt="Conference Audience" 
                                className="w-full h-[400px] sm:h-[480px] object-cover"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-6 space-y-6 pt-6 lg:pt-0">
                        <div>
                            <div className="inline-flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-widest mb-2">
                                <span className="w-2 h-2 rounded-full bg-[#7c5dfa]"></span>
                                About Us
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                                Behind this event
                            </h2>
                        </div>

                        <p className="text-slate-500 text-sm sm:text-base font-light leading-relaxed">
                            Discover the vision that drives this event—a commitment to bringing together innovators, leaders, and changemakers to share knowledge, spark inspiration, and create meaningful connections.
                        </p>

                        <div className="bg-slate-100/80 p-1.5 rounded-2xl inline-flex gap-1.5 w-full sm:w-auto">
                            <button
                                onClick={() => setActiveTab('mission')}
                                className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                                    activeTab === 'mission'
                                        ? 'bg-white text-slate-900 shadow-sm'
                                        : 'text-slate-500 hover:text-slate-900'
                                }`}
                            >
                                Our Mission
                            </button>
                            <button
                                onClick={() => setActiveTab('vision')}
                                className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                                    activeTab === 'vision'
                                        ? 'bg-white text-slate-900 shadow-sm'
                                        : 'text-slate-500 hover:text-slate-900'
                                }`}
                            >
                                Our Vision
                            </button>
                            <button
                                onClick={() => setActiveTab('goal')}
                                className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                                    activeTab === 'goal'
                                        ? 'bg-white text-slate-900 shadow-sm'
                                        : 'text-slate-500 hover:text-slate-900'
                                }`}
                            >
                                Our Goal
                            </button>
                        </div>

                        <p className="text-slate-600 text-sm leading-relaxed min-h-[60px] font-light">
                            {tabContent[activeTab]}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                <div className="w-11 h-11 rounded-xl bg-[#7c5dfa] text-white flex items-center justify-center shrink-0 shadow-md">
                                    <FaCalendarDays className="text-lg" />
                                </div>
                                <span className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                                    Receive real-time event updates.
                                </span>
                            </div>

                            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                <div className="w-11 h-11 rounded-xl bg-[#7c5dfa] text-white flex items-center justify-center shrink-0 shadow-md">
                                    <FaEye className="text-lg" />
                                </div>
                                <span className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                                    Receive real-time event updates.
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-100">
                            <button className="bg-[#7c5dfa] hover:bg-[#6c4ce8] text-white font-medium text-sm px-7 py-3.5 rounded-full transition-all shadow-lg shadow-purple-500/25">
                                Learn More About
                            </button>

                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-[#7c5dfa] text-white flex items-center justify-center shadow-md">
                                    <FaPhone className="text-base" />
                                </div>
                                <div>
                                    <span className="block text-xs font-bold text-slate-900">Call Now!</span>
                                    <span className="text-xs text-slate-500 font-light">+00 123 456 789</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
