import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const supportCards = [
    {
        tag: 'Support Hub',
        title: 'Service Network',
        desc: 'Experience our rapid response system with 35+ specialized sales & service outlets across India, backed by a 24x7 customer care team.',
        cta: 'Find a Center',
        ctaStyle: 'primary',
    },
    {
        tag: 'Logistics',
        title: 'Spare Parts',
        desc: 'A global logistics network and localized warehousing ensure that critical components are available when you need them, anywhere in India.',
        cta: 'Order Parts',
        ctaStyle: 'dark',
    },
    {
        tag: 'Training',
        title: 'Technical Center',
        desc: 'Our Chakan-based training center in Pune provides world-class instruction for operators and maintenance technicians across all SANY product lines.',
        cta: 'Learn More',
        ctaStyle: 'dark',
    },
];

const Support = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.page-hero-content',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
            );
            gsap.fromTo('.support-card',
                { y: 40, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out',
                    scrollTrigger: { trigger: '.support-cards-grid', start: 'top 80%', once: true }
                }
            );
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="bg-white min-h-screen">

            {/* Dark Hero Banner */}
            <div className="bg-dark relative overflow-hidden pt-32 pb-24 px-8">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

                <div className="max-w-7xl mx-auto page-hero-content">
                    <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-6 block">Service & Support</span>
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-white leading-none">
                        We're with You <span className="text-primary italic">24/7.</span>
                    </h1>
                    <div className="h-1 w-24 bg-primary mb-8" />
                    <p className="text-neutral-400 text-xl max-w-3xl leading-relaxed font-medium">
                        Unmatched 24/7 technical support and a nationwide spare parts network — engineered to keep your SANY equipment running at peak performance, every single day.
                    </p>

                    {/* Helpline strip */}
                    <div className="mt-12 inline-flex items-center gap-6 bg-white/5 border border-white/10 rounded-2xl px-8 py-5">
                        <div>
                            <div className="text-xs font-black uppercase tracking-widest text-neutral-500 mb-1">24x7 Toll-Free Helpline</div>
                            <div className="text-3xl font-black text-primary tracking-tighter">1800-209-3337</div>
                        </div>
                        <a
                            href="tel:18002093337"
                            className="bg-primary hover:bg-red-700 text-white font-black uppercase tracking-widest text-xs px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/20"
                        >
                            Call Now
                        </a>
                    </div>
                </div>
            </div>

            {/* Support Cards */}
            <div className="bg-white py-24 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="support-cards-grid grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                        {supportCards.map((card, i) => (
                            <div key={i} className="support-card bg-white border border-neutral-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden">
                                <div className="h-1 w-full bg-neutral-100 group-hover:bg-primary transition-colors duration-300" />
                                <div className="p-10">
                                    <span className="text-primary font-black uppercase tracking-widest text-xs mb-4 block">{card.tag}</span>
                                    <h3 className="text-2xl font-black uppercase tracking-tighter mb-6 text-dark group-hover:text-primary transition-colors">{card.title}</h3>
                                    <p className="text-neutral-500 mb-8 font-medium leading-relaxed text-sm">{card.desc}</p>
                                    <button
                                        className={`font-black py-4 px-8 rounded-xl uppercase text-xs tracking-widest transition-all duration-300 hover:scale-105 shadow-sm
                                            ${card.ctaStyle === 'primary'
                                                ? 'bg-primary text-white hover:bg-dark shadow-primary/20'
                                                : 'bg-dark text-white hover:bg-primary'
                                            }`}
                                    >
                                        {card.cta}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Regional Offices */}
                    <div className="bg-neutral-50 border border-neutral-100 rounded-3xl p-12 shadow-sm">
                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">
                            <div className="lg:w-1/2">
                                <span className="text-primary text-xs font-black uppercase tracking-[0.25em] mb-4 block">Nationwide Presence</span>
                                <h2 className="text-4xl font-black uppercase tracking-tighter mb-4 text-dark leading-none">
                                    Our Offices
                                </h2>
                                <div className="h-1 w-16 bg-primary mb-6" />
                                <p className="text-neutral-500 text-base font-medium leading-relaxed">
                                    With offices across India's key business hubs, SANY India ensures you get local expertise and rapid response wherever your project is.
                                </p>
                            </div>
                            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                                {[
                                    { city: 'Pune', label: 'Head Office', phone: '+91 20 6677 1600' },
                                    { city: 'New Delhi', label: 'North India', phone: '+91 11 4560 7800' },
                                    { city: 'Mumbai', label: 'West India', phone: '+91 22 6192 5500' },
                                    { city: 'Chennai', label: 'South India', phone: '+91 44 4203 8900' },
                                    { city: 'Kolkata', label: 'East India', phone: '+91 33 4050 7000' },
                                    { city: 'Hyderabad', label: 'Deccan', phone: '+91 40 6718 8900' },
                                ].map((o, i) => (
                                    <div key={i} className="bg-white border border-neutral-100 rounded-xl p-5 hover:border-primary/40 hover:shadow-md transition-all duration-300">
                                        <div className="font-black text-dark text-sm">{o.city}</div>
                                        <div className="text-primary text-[10px] font-black uppercase tracking-widest mt-0.5">{o.label}</div>
                                        <div className="text-neutral-400 text-xs font-medium mt-2">{o.phone}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Support;
