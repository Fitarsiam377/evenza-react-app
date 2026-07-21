import React, { useState } from 'react';
import customerImg from '../assets/Customer-BxAIQYuz.png';
import { FaPlus, FaMinus } from 'react-icons/fa6';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(2);

    const faqs = [
        {
            id: 1,
            question: '1. How does the complete event register process actually work?',
            answer: 'Registering is simple! Choose your preferred ticket package on our pricing section, complete the secure online checkout, and you will instantly receive your digital event pass via email.'
        },
        {
            id: 2,
            question: '2. Where is the main event venue located precisely?',
            answer: 'The main event takes place at the Central Business Innovation Center, Street Block 12, Sector 4, Ipsum City. Detailed directions and parking guides are sent after registration.'
        },
        {
            id: 3,
            question: '3. Can attendees freely switch between sessions and tracks?',
            answer: 'Our event is designed with flexible scheduling, allowing you to move between halls, select sessions that interest you most, and customize your learning experience throughout the day.'
        },
        {
            id: 4,
            question: '4. Does the event provide virtual participation options online?',
            answer: 'Yes! All keynote sessions and major workshops are live-streamed in high definition with interactive Q&A features for virtual attendees worldwide.'
        },
        {
            id: 5,
            question: '5. What is the event refund and cancellation policy?',
            answer: 'We offer full refunds up to 14 days before the event date. After that, tickets can be freely transferred to another colleague or attendee at any time.'
        }
    ];

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-24 bg-white text-slate-800">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    <div className="lg:col-span-5 flex justify-center lg:justify-start">
                        <div className="relative w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl">
                            <img 
                                src={customerImg} 
                                alt="Customer Experience" 
                                className="w-full h-[460px] sm:h-[530px] object-cover"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-6">
                        <div>
                            <div className="inline-flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-widest mb-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#7c5dfa]"></span>
                                FAQ's
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                                What our customers say about their experience
                            </h2>
                        </div>

                        <div className="space-y-3.5 pt-2">
                            {faqs.map((faq, index) => {
                                const isOpen = openIndex === index;
                                return (
                                    <div 
                                        key={faq.id}
                                        onClick={() => toggleFaq(index)}
                                        className="bg-[#f8f8fa] border border-slate-100 rounded-2xl p-4 sm:p-5 transition-all duration-300 cursor-pointer"
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <h3 className="text-sm sm:text-base font-bold text-slate-900">
                                                {faq.question}
                                            </h3>
                                            <div className="w-7 h-7 rounded-full border border-purple-200/60 flex items-center justify-center text-[#7c5dfa] shrink-0 bg-white shadow-sm">
                                                {isOpen ? <FaMinus className="text-xs" /> : <FaPlus className="text-xs" />}
                                            </div>
                                        </div>

                                        {isOpen && (
                                            <div className="pt-4 mt-3 border-t border-slate-200/60">
                                                <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
