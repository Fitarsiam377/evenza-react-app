import React from 'react';
import videoBg from '../assets/videoBg.png';
import { FaPlay } from 'react-icons/fa6';

const Video = () => {
    return (
        <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="relative w-full h-[350px] sm:h-[450px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl group flex items-center justify-center">
                    <img 
                        src={videoBg} 
                        alt="Conference Video Showcase" 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#130b35]/60 via-purple-900/20 to-[#130b35]/60"></div>

                    <button 
                        aria-label="Play Conference Video"
                        className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#7c5dfa] hover:bg-[#6c4ce8] text-white flex items-center justify-center text-xl sm:text-2xl shadow-2xl shadow-purple-600/50 hover:scale-110 transition-all duration-300 cursor-pointer"
                    >
                        <FaPlay className="ml-1 text-white" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Video;
