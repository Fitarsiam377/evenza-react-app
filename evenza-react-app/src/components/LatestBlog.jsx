import React from 'react';
import photo1 from '../assets/photo1-D4U72sRM.png';
import image5 from '../assets/image-5-BrOM58yp.png';
import image6 from '../assets/image6-B1EGgt2L.png';
import { FaUser, FaArrowRight } from 'react-icons/fa6';

const LatestBlog = () => {
    return (
        <section id="blog" className="py-24 bg-white text-slate-800">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7c5dfa]"></span>
                        Latest Blog
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                        Explore our latest insights stories <br className="hidden sm:inline" />
                        and updates
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-6 bg-[#f8f8fa] border border-slate-100 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                        <div>
                            <div className="rounded-2xl overflow-hidden mb-6 h-[260px] sm:h-[320px] bg-slate-200">
                                <img 
                                    src={photo1} 
                                    alt="Mastering Public Speaking" 
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <div className="px-2 space-y-3">
                                <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                                    <div className="w-6 h-6 rounded-full border border-purple-200 text-[#7c5dfa] flex items-center justify-center bg-white shadow-xs">
                                        <FaUser className="text-[10px]" />
                                    </div>
                                    <span>Esther Howard</span>
                                </div>

                                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                                    Mastering Public Speaking: Expert Tips for Confident Presentations
                                </h3>

                                <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed">
                                    Improve your communication skills with proven techniques used by world-class speakers to captivate and inspire audiences.
                                </p>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-200/60 mt-6 px-2">
                            <a 
                                href="#blog-detail" 
                                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7c5dfa] hover:gap-3 transition-all"
                            >
                                <span>Read More</span>
                                <FaArrowRight className="text-xs" />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                        <div className="bg-[#f8f8fa] border border-slate-100 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center flex-1">
                            <div className="sm:col-span-5 h-44 rounded-2xl overflow-hidden bg-slate-200">
                                <img 
                                    src={image5} 
                                    alt="Self Defense Skills" 
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <div className="sm:col-span-7 flex flex-col justify-between h-full py-1">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                                        <div className="w-6 h-6 rounded-full border border-purple-200 text-[#7c5dfa] flex items-center justify-center bg-white shadow-xs">
                                            <FaUser className="text-[10px]" />
                                        </div>
                                        <span>Esther Howard</span>
                                    </div>

                                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                                        Simple Self-Defense Skills Everyone Should Learn for Safety
                                    </h3>
                                </div>

                                <div className="pt-4 border-t border-slate-200/60 mt-4">
                                    <a 
                                        href="#blog-detail" 
                                        className="inline-flex items-center gap-2 text-xs font-bold text-[#7c5dfa] hover:gap-3 transition-all"
                                    >
                                        <span>Read More</span>
                                        <FaArrowRight className="text-xs" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#f8f8fa] border border-slate-100 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center flex-1">
                            <div className="sm:col-span-5 h-44 rounded-2xl overflow-hidden bg-slate-200">
                                <img 
                                    src={image6} 
                                    alt="Power of Networking" 
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <div className="sm:col-span-7 flex flex-col justify-between h-full py-1">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                                        <div className="w-6 h-6 rounded-full border border-purple-200 text-[#7c5dfa] flex items-center justify-center bg-white shadow-xs">
                                            <FaUser className="text-[10px]" />
                                        </div>
                                        <span>Esther Howard</span>
                                    </div>

                                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                                        The Power of Networking: Building Connections That Last
                                    </h3>
                                </div>

                                <div className="pt-4 border-t border-slate-200/60 mt-4">
                                    <a 
                                        href="#blog-detail" 
                                        className="inline-flex items-center gap-2 text-xs font-bold text-[#7c5dfa] hover:gap-3 transition-all"
                                    >
                                        <span>Read More</span>
                                        <FaArrowRight className="text-xs" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LatestBlog;
