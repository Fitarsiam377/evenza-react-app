import React from 'react';
import speaker1 from '../assets/speaker1.png';
import speaker2 from '../assets/speaker2-CLww-OOz.png';
import speaker3 from '../assets/speaker3-DBUmmcfs.png';
import { FaShareNodes } from 'react-icons/fa6';

const Speaker = () => {
    const speakers = [
        {
            id: 1,
            name: 'Sophia Rodrigues',
            role: 'Global Marketing Director',
            image: speaker1
        },
        {
            id: 2,
            name: 'Jacob Jones',
            role: 'Lead AI Research Scientist',
            image: speaker2
        },
        {
            id: 3,
            name: 'Arlene McCoy',
            role: 'Innovation Strategy Expert',
            image: speaker3
        }
    ];

    return (
        <section id="speakers" className="py-24 bg-white text-slate-800">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7c5dfa]"></span>
                        Our Speakers
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                        Introducing the expert speakers
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {speakers.map((item) => (
                        <div 
                            key={item.id} 
                            className="bg-[#f8f8fa] rounded-3xl p-4 border border-slate-100/80 shadow-sm hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className="rounded-2xl overflow-hidden aspect-[4/4.5] mb-4 bg-slate-200">
                                <img 
                                    src={item.image} 
                                    alt={item.name} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <div className="flex items-center justify-between px-3 py-2">
                                <div>
                                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                                        {item.name}
                                    </h3>
                                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                                        {item.role}
                                    </p>
                                </div>

                                <button 
                                    aria-label={`Share ${item.name}`}
                                    className="w-10 h-10 rounded-full bg-[#7c5dfa] hover:bg-[#6c4ce8] text-white flex items-center justify-center transition-all shadow-md shadow-purple-500/20 shrink-0"
                                >
                                    <FaShareNodes className="text-sm" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Speaker;
