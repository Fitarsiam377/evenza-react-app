import React, { useState } from 'react';
import event1 from '../assets/event-1-C3v_3_Mq.png';
import event2 from '../assets/event-2-Bl8MD33S.png';
import event3 from '../assets/event-3-0RuqzmdC.png';
import event4 from '../assets/event-4-CpkzzeLu.png';
import { FaLocationDot } from 'react-icons/fa6';

const Event = () => {
    const [activeDay, setActiveDay] = useState('day2');

    const scheduleData = {
        day1: [
            {
                id: 1,
                time: '9:00 AM - 5:30 PM',
                date: '21 March 2025',
                title: 'Keynote & Opening Ceremony',
                desc: 'Join industry leaders for an inspirational opening session outlining global trends and key innovation drivers.',
                location: 'Street, Block 12\nSector 4, Ipsum City',
                image: event1
            },
            {
                id: 2,
                time: '10:30 AM - 4:00 PM',
                date: '21 March 2025',
                title: 'Tech & AI Integration Panel',
                desc: 'Explore cutting-edge artificial intelligence solutions and their practical implementations across enterprise workflows.',
                location: 'Street, Block 12\nSector 4, Ipsum City',
                image: event2
            }
        ],
        day2: [
            {
                id: 1,
                time: '9:00 AM - 5:30 PM',
                date: '22 March 2025',
                title: 'Professional Skills Development Workshop',
                desc: 'Unlock your potential and elevate your career with our Professional Skills Development designed students, working professionals.',
                location: 'Street, Block 12\nSector 4, Ipsum City',
                image: event1
            },
            {
                id: 2,
                time: '10:00 AM - 4:00 PM',
                date: '05 May 2025',
                title: 'Leadership & Growth Conference',
                desc: 'Unlock your potential and elevate your career with our Professional Skills Development designed students, working professionals.',
                location: 'Street, Block 12\nSector 4, Ipsum City',
                image: event2
            },
            {
                id: 3,
                time: '8:30 AM - 6:00 PM',
                date: '20 June 2025',
                title: 'Digital Marketing Masterclass',
                desc: 'Unlock your potential and elevate your career with our Professional Skills Development designed students, working professionals.',
                location: 'Street, Block 12\nSector 4, Ipsum City',
                image: event3
            },
            {
                id: 4,
                time: '11:00 AM - 3:00 PM',
                date: '10 April 2025',
                title: 'Annual Innovation Summit 2025',
                desc: 'Unlock your potential and elevate your career with our Professional Skills Development designed students, working professionals.',
                location: 'Street, Block 12\nSector 4, Ipsum City',
                image: event4
            }
        ],
        day3: [
            {
                id: 1,
                time: '9:30 AM - 4:00 PM',
                date: '23 March 2025',
                title: 'Networking & Global Expo',
                desc: 'Connect directly with investors, startup founders, and global recruiters in an open networking lounge.',
                location: 'Street, Block 12\nSector 4, Ipsum City',
                image: event3
            },
            {
                id: 2,
                time: '2:00 PM - 6:00 PM',
                date: '23 March 2025',
                title: 'Awards Ceremony & Closing Party',
                desc: 'Celebrate top achievements and network with keynote speakers during the final closing celebration.',
                location: 'Street, Block 12\nSector 4, Ipsum City',
                image: event4
            }
        ]
    };

    return (
        <section id="schedule" className="py-24 bg-gradient-to-b from-[#130b35] via-[#0f082a] to-[#09051b] text-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
                    <div className="inline-flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7c5dfa]"></span>
                        Our Event Schedule
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                        Explore the complete schedule for <br className="hidden sm:inline" />
                        our event
                    </h2>
                </div>

                <div className="flex justify-center mb-16">
                    <div className="bg-white/10 border border-white/15 backdrop-blur-md p-1.5 rounded-full inline-flex items-center gap-1.5">
                        <button
                            onClick={() => setActiveDay('day1')}
                            className={`px-7 py-2.5 rounded-full text-sm font-bold transition-all ${
                                activeDay === 'day1'
                                    ? 'bg-white text-slate-900 shadow-lg'
                                    : 'text-slate-300 hover:text-white'
                            }`}
                        >
                            Day 01
                        </button>
                        <button
                            onClick={() => setActiveDay('day2')}
                            className={`px-7 py-2.5 rounded-full text-sm font-bold transition-all ${
                                activeDay === 'day2'
                                    ? 'bg-white text-slate-900 shadow-lg'
                                    : 'text-slate-300 hover:text-white'
                            }`}
                        >
                            Day 02
                        </button>
                        <button
                            onClick={() => setActiveDay('day3')}
                            className={`px-7 py-2.5 rounded-full text-sm font-bold transition-all ${
                                activeDay === 'day3'
                                    ? 'bg-white text-slate-900 shadow-lg'
                                    : 'text-slate-300 hover:text-white'
                            }`}
                        >
                            Day 03
                        </button>
                    </div>
                </div>

                <div className="divide-y divide-white/10 border-t border-b border-white/10">
                    {scheduleData[activeDay].map((item) => (
                        <div 
                            key={item.id}
                            className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center hover:bg-white/[0.02] transition-colors"
                        >
                            <div className="md:col-span-4 flex items-center gap-4">
                                <img 
                                    src={item.image} 
                                    alt={item.title} 
                                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shrink-0 border border-purple-400/30"
                                />
                                <div>
                                    <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                                        {item.time}
                                    </h4>
                                    <span className="text-xs sm:text-sm text-slate-400 font-medium">
                                        {item.date}
                                    </span>
                                </div>
                            </div>

                            <div className="md:col-span-5 space-y-1.5">
                                <h3 className="text-base sm:text-lg font-bold text-white">
                                    {item.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>

                            <div className="md:col-span-3 flex items-center md:justify-end gap-3">
                                <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-purple-400">
                                    <FaLocationDot className="text-xs" />
                                </div>
                                <div className="text-xs text-slate-300 font-medium leading-relaxed whitespace-pre-line">
                                    {item.location}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Event;
