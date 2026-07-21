import React from 'react';
import exper1 from '../assets/exper1-B1aYq6jK.png';
import exper2 from '../assets/exper2-Bh1NWKtO.png';
import exper3 from '../assets/exper3-Bt_sQCdV.png';
import customer from '../assets/Customer-BxAIQYuz.png';
import event1 from '../assets/event-1-C3v_3_Mq.png';
import event2 from '../assets/event-2-Bl8MD33S.png';
import { FaStar, FaQuoteRight, FaBolt, FaCircleNodes, FaWater, FaCompass } from 'react-icons/fa6';

const Testomonial = () => {
    return (
        <section id="testimonials" className="py-24 bg-gradient-to-b from-[#130a35] via-[#0f0729] to-[#09041b] text-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7c5dfa]"></span>
                        Testimonials
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                        What our customers say about their <br className="hidden sm:inline" />
                        experience
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12 items-stretch">
                    <div className="bg-[#7c5dfa] text-white p-8 rounded-3xl flex flex-col justify-between shadow-2xl shadow-purple-600/30 min-h-[340px]">
                        <div>
                            <div className="flex -space-x-2 mb-4">
                                <img className="w-8 h-8 rounded-full border-2 border-purple-400 object-cover" src={exper1} alt="Attendee 1" />
                                <img className="w-8 h-8 rounded-full border-2 border-purple-400 object-cover" src={exper2} alt="Attendee 2" />
                                <img className="w-8 h-8 rounded-full border-2 border-purple-400 object-cover" src={exper3} alt="Attendee 3" />
                                <img className="w-8 h-8 rounded-full border-2 border-purple-400 object-cover" src={customer} alt="Attendee 4" />
                            </div>
                            <p className="text-xs text-purple-100 font-medium leading-tight">
                                Over 15,000+ Attendees <br />
                                Connected Worldwide
                            </p>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-xl font-bold leading-tight">
                                Client Experience Speak <br />
                                For Themselves
                            </h3>
                            <div>
                                <a 
                                    href="#reviews" 
                                    className="inline-block bg-white text-slate-900 font-semibold text-xs px-6 py-2.5 rounded-full hover:bg-slate-100 transition-all shadow-md"
                                >
                                    View All Reviews
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#18113c] text-white p-8 rounded-3xl border border-white/5 flex flex-col justify-between min-h-[340px]">
                        <div>
                            <div className="flex items-center gap-1 text-[#7c5dfa] mb-6">
                                <FaStar className="text-sm" />
                                <FaStar className="text-sm" />
                                <FaStar className="text-sm" />
                                <FaStar className="text-sm" />
                                <FaStar className="text-sm" />
                            </div>
                            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                                "Truly outstanding service! The team exceeded our expectations with their professionalism, creativity, and quick turnaround time. Highly recommended for anyone seeking quality and reliability."
                            </p>
                        </div>

                        <div className="pt-6 border-t border-white/10 flex items-center justify-between mt-6">
                            <div className="flex items-center gap-3">
                                <img className="w-10 h-10 rounded-full object-cover border border-purple-400/30" src={event1} alt="Ralph Edwards" />
                                <div>
                                    <h4 className="text-sm font-bold text-white">Ralph Edwards</h4>
                                    <span className="text-xs text-slate-400 font-medium">Global Marketing Director</span>
                                </div>
                            </div>
                            <FaQuoteRight className="text-[#7c5dfa] text-xl opacity-80" />
                        </div>
                    </div>

                    <div className="bg-[#18113c] text-white p-8 rounded-3xl border border-white/5 flex flex-col justify-between min-h-[340px]">
                        <div>
                            <div className="flex items-center gap-1 text-[#7c5dfa] mb-6">
                                <FaStar className="text-sm" />
                                <FaStar className="text-sm" />
                                <FaStar className="text-sm" />
                                <FaStar className="text-sm" />
                                <FaStar className="text-sm" />
                            </div>
                            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                                "Truly outstanding service! The team exceeded our expectations with their professionalism, creativity, and quick turnaround time. Highly recommended for anyone seeking quality and reliability."
                            </p>
                        </div>

                        <div className="pt-6 border-t border-white/10 flex items-center justify-between mt-6">
                            <div className="flex items-center gap-3">
                                <img className="w-10 h-10 rounded-full object-cover border border-purple-400/30" src={event2} alt="Kristin Watson" />
                                <div>
                                    <h4 className="text-sm font-bold text-white">Kristin Watson</h4>
                                    <span className="text-xs text-slate-400 font-medium">Global Marketing Director</span>
                                </div>
                            </div>
                            <FaQuoteRight className="text-[#7c5dfa] text-xl opacity-80" />
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-center gap-2 mb-20">
                    <span className="w-2 h-2 rounded-full bg-white/20"></span>
                    <span className="w-6 h-2 rounded-full bg-[#7c5dfa]"></span>
                    <span className="w-2 h-2 rounded-full bg-white/20"></span>
                </div>

                <div className="pt-12 border-t border-white/10 text-center">
                    <p className="text-slate-400 text-xs sm:text-sm font-light mb-8">
                        Supported by Brands That Inspire Innovation
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-80">
                        <div className="flex items-center gap-2 font-bold text-lg text-white">
                            <FaBolt className="text-[#7c5dfa] text-xl" />
                            <span>Logoipsum</span>
                        </div>
                        <div className="flex items-center gap-2 font-bold text-lg text-white">
                            <FaCircleNodes className="text-[#7c5dfa] text-xl" />
                            <span>Logoipsum</span>
                        </div>
                        <div className="flex items-center gap-2 font-bold text-lg text-white">
                            <FaWater className="text-[#7c5dfa] text-xl" />
                            <span>Logoipsum</span>
                        </div>
                        <div className="flex items-center gap-2 font-bold text-lg text-white">
                            <FaCompass className="text-[#7c5dfa] text-xl" />
                            <span>Logoipsum</span>
                        </div>
                        <div className="flex items-center gap-2 font-bold text-lg text-white">
                            <FaBolt className="text-[#7c5dfa] text-xl" />
                            <span>Logoipsum</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testomonial;
