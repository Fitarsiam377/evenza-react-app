import React from 'react';
import bgPattern from '../assets/bg-kJsMpov1.png';
import { FaBell, FaCalendarCheck, FaChartSimple, FaTicketSimple, FaStar, FaArrowRight } from 'react-icons/fa6';

const Feature = () => {
    const features = [
        {
            id: 1,
            title: 'Event Planning Manage',
            desc: 'Deliver seamless virtual experience with high-quality streaming and interactive tools.',
            icon: FaCalendarCheck,
            highlighted: false
        },
        {
            id: 2,
            title: 'Conference Coordination',
            desc: 'Deliver seamless virtual experience with high-quality streaming and interactive tools.',
            icon: FaBell,
            highlighted: true
        },
        {
            id: 3,
            title: 'Venue Booking & Setup',
            desc: 'Deliver seamless virtual experience with high-quality streaming and interactive tools.',
            icon: FaTicketSimple,
            highlighted: false
        },
        {
            id: 4,
            title: 'Post-Event Analytics',
            desc: 'Deliver seamless virtual experience with high-quality streaming and interactive tools.',
            icon: FaChartSimple,
            highlighted: false
        }
    ];

    return (
        <section id="features" className="py-24 bg-[#0e0a2d] text-white relative overflow-hidden">

            <div className="absolute inset-0 z-0">
                <img 
                    src={bgPattern} 
                    alt="Background Pattern" 
                    className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 text-white font-bold text-xs tracking-widest uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7c5dfa]"></span>
                        Core Feature
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                        Core features that power our <br className="hidden sm:inline" />
                        exceptional services
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {features.map((item) => {
                        const IconComponent = item.icon;
                        return (
                            <div 
                                key={item.id}
                                className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 min-h-[340px] ${
                                    item.highlighted
                                        ? 'bg-[#7c5dfa] text-white shadow-2xl shadow-purple-600/30 scale-[1.02]'
                                        : 'bg-[#18123c] text-white border border-white/5 hover:border-purple-500/30 hover:bg-[#1f184b]'
                                }`}
                            >
                                <div className="space-y-6">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 ${
                                        item.highlighted 
                                            ? 'bg-white text-[#7c5dfa]' 
                                            : 'bg-[#7c5dfa]/25 text-[#a78bfa]'
                                    }`}>
                                        <IconComponent />
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-xl font-bold leading-snug">
                                            {item.title}
                                        </h3>
                                        <p className={`text-sm leading-relaxed font-light ${
                                            item.highlighted ? 'text-purple-100' : 'text-slate-300'
                                        }`}>
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                                <div className="pt-6 border-t border-white/10 mt-6">
                                    <a 
                                        href="#details" 
                                        className={`inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all ${
                                            item.highlighted ? 'text-white' : 'text-slate-300 hover:text-white'
                                        }`}
                                    >
                                        <span>Read More</span>
                                        <FaArrowRight className="text-xs" />
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="text-center space-y-3 pt-4">
                    <p className="text-slate-400 text-xs sm:text-sm font-light">
                        Join our team and help weave innovation, quality, and success together worldwide.
                    </p>
                    <div className="flex items-center justify-center gap-2 text-sm font-semibold">
                        <span className="text-white">4.9/5</span>
                        <div className="flex items-center gap-1 text-purple-400">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                        </div>
                        <span className="text-white ml-1">Our 4200 Review</span>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Feature;
