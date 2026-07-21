import React from 'react';
import { FaLayerGroup, FaAward, FaGem, FaCircleCheck } from 'react-icons/fa6';

const Pricing = () => {
    const plans = [
        {
            id: 1,
            name: 'Basic Package',
            subtitle: 'Perfect for first-time attend',
            price: '$49',
            period: '/One-Time',
            icon: FaLayerGroup,
            popular: false,
            buttonText: 'Get Basic Package',
            features: [
                'Entry to all standard sessions',
                'Reserved seating in select session',
                'Meet & greet with speakers',
                'Premium networking lounge'
            ]
        },
        {
            id: 2,
            name: 'Standard Pass',
            subtitle: 'Perfect for first-time attend',
            price: '$59',
            period: '/One-Time',
            icon: FaAward,
            popular: true,
            buttonText: 'Get Standard Pass',
            features: [
                'Entry to all standard sessions',
                'Reserved seating in select session',
                'Meet & greet with speakers',
                'Premium networking lounge'
            ]
        },
        {
            id: 3,
            name: 'Premium Pass',
            subtitle: 'Perfect for first-time attend',
            price: '$69',
            period: '/One-Time',
            icon: FaGem,
            popular: false,
            buttonText: 'Get Premium Pass',
            features: [
                'Entry to all standard sessions',
                'Reserved seating in select session',
                'Meet & greet with speakers',
                'Premium networking lounge'
            ]
        }
    ];

    return (
        <section id="pricing" className="py-24 bg-white text-slate-800">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <div className="inline-flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7c5dfa]"></span>
                        Pricing Plan
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                        Discover our flexible pricing plans <br className="hidden sm:inline" />
                        for attendees
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    {plans.map((plan) => {
                        const IconComponent = plan.icon;
                        return (
                            <div 
                                key={plan.id}
                                className="bg-[#f8f8fa] border border-slate-100 rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
                            >
                                {plan.popular && (
                                    <div className="absolute top-6 -right-10 bg-[#7c5dfa] text-white text-[10px] font-bold tracking-widest px-10 py-1 uppercase transform rotate-45 shadow-md">
                                        POPULAR
                                    </div>
                                )}

                                <div>
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-12 h-12 rounded-2xl bg-[#7c5dfa] text-white flex items-center justify-center text-xl shrink-0 shadow-md shadow-purple-500/20">
                                            <IconComponent />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">
                                                {plan.name}
                                            </h3>
                                            <p className="text-xs text-slate-400 font-medium">
                                                {plan.subtitle}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-baseline gap-1 mb-6">
                                        <span className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                                            {plan.price}
                                        </span>
                                        <span className="text-xs text-slate-400 font-medium">
                                            {plan.period}
                                        </span>
                                    </div>

                                    <div className="bg-white rounded-2xl p-6 border border-slate-100/80 shadow-sm space-y-4">
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-900">
                                                What's Included:
                                            </h4>
                                            <p className="text-xs text-slate-400 font-light mt-0.5">
                                                It could relate to a subscription
                                            </p>
                                        </div>

                                        <div className="border-t border-slate-100 pt-4 space-y-3">
                                            {plan.features.map((feature, idx) => (
                                                <div key={idx} className="flex items-center gap-3">
                                                    <FaCircleCheck className="text-[#7c5dfa] text-sm shrink-0" />
                                                    <span className="text-xs sm:text-sm text-slate-600 font-medium">
                                                        {feature}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="pt-2">
                                            <button className="w-full bg-[#7c5dfa] hover:bg-[#6c4ce8] text-white font-semibold text-sm py-3 px-6 rounded-full transition-all shadow-md shadow-purple-500/25">
                                                {plan.buttonText}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
