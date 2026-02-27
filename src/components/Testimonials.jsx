import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        name: "Mr. Pritam Mhatre",
        role: "Fleet Owner",
        sector: "Road, Quarry & General Construction",
        since: "2014",
        fleetStat: "50+ SANY Machines",
        rating: 5,
        quote: "We are working in Road, Quarry and General Construction space since last 38 years. We have a fleet of 100+ excavators, Motor Graders, Piling Rigs, Tippers and Concrete machinery. Our First Sany Excavator was purchased in the year 2014 and today we have a fleet of 50+ Sany Machines including Excavators, Motor Graders, and Piling Rigs etc. SANY machines are built with latest technology which helps us in faster operation at work site with lower fuel consumption. SANY Service has been always outstanding and the major attraction why we prefer SANY Machines. Looking forward to strengthen the relationship.",
        machines: ["Excavators", "Motor Graders", "Piling Rigs"]
    },
    {
        name: "Mr. Ramu Ravuri",
        role: "Contractor",
        sector: "Road Construction",
        since: "2023",
        fleetStat: "100+ Machines Purchased",
        rating: 5,
        quote: "We recently purchased more than 100 numbers of equipment from SANY which includes excavators, motor graders and transit mixers to be specifically deployed on the road project. We feel it is a pleasure to be associated with SANY India. We have noticed that performance parameters of SANY equipment in respect of fuel economy, reliability and productivity surpass that of other similar equipment available in market. We do not hesitate to recommend the product and services offered by Sany and we wish SANY all the best in all its future endeavors.",
        machines: ["Excavators", "Motor Graders", "Transit Mixers"]
    }
];

const StarRating = ({ count }) => (
    <div className="flex gap-1 mb-6">
        {Array.from({ length: count }).map((_, i) => (
            <svg key={i} className="w-5 h-5 text-primary fill-primary" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
);

export const Testimonials = () => {
    const sectionRef = useRef(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.testimonial-header',
                { y: 40, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true }
                }
            );
            gsap.fromTo('.testimonial-card',
                { y: 60, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="bg-dark py-32 px-8 overflow-hidden relative">
            {/* Background accent */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="testimonial-header opacity-0 mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                    <div>
                        <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-4 block">What Our Customers Say</span>
                        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-white">
                            Trusted by<br />
                            <span className="text-primary italic">Fleet Owners.</span>
                        </h2>
                    </div>
                    <p className="text-neutral-400 text-lg max-w-md leading-relaxed font-medium">
                        Over 10,000 satisfied customers across India trust SANY for their most demanding projects.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {testimonials.map((t, idx) => (
                        <div
                            key={idx}
                            className={`testimonial-card opacity-0 relative p-8 rounded-2xl border transition-all duration-500 cursor-pointer
                                ${active === idx
                                    ? 'bg-primary border-primary shadow-2xl shadow-primary/20 scale-[1.02]'
                                    : 'bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/8'
                                }`}
                            onClick={() => setActive(idx)}
                        >
                            {/* Quote mark */}
                            <div className={`text-7xl font-serif leading-none mb-2 -mt-2 ${active === idx ? 'text-white/30' : 'text-primary/30'}`}>"</div>

                            <StarRating count={t.rating} />

                            <p className={`text-base leading-relaxed mb-8 font-medium ${active === idx ? 'text-white' : 'text-neutral-300'}`}>
                                "{t.quote}"
                            </p>

                            <div className={`pt-6 border-t ${active === idx ? 'border-white/20' : 'border-white/10'}`}>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className={`font-black text-lg tracking-tight ${active === idx ? 'text-white' : 'text-white'}`}>{t.name}</p>
                                        <p className={`text-sm font-medium mt-1 ${active === idx ? 'text-white/70' : 'text-neutral-500'}`}>{t.role} · {t.sector}</p>
                                    </div>
                                    <div className={`text-right text-xs font-black uppercase tracking-widest ${active === idx ? 'text-white' : 'text-primary'}`}>
                                        {t.fleetStat}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-4">
                                    {t.machines.map((m, i) => (
                                        <span key={i} className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full
                                            ${active === idx ? 'bg-white/20 text-white' : 'bg-white/5 text-neutral-400'}`}>
                                            {m}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Trust strip */}
                <div className="mt-20 pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { value: '10,000+', label: 'Satisfied Customers' },
                        { value: '35+', label: 'Sales & Service Centers' },
                        { value: '98%', label: 'Uptime Guarantee' },
                        { value: '24/7', label: 'After-Sales Support' },
                    ].map((item, i) => (
                        <div key={i} className="text-center">
                            <div className="text-4xl font-black text-primary tracking-tighter mb-2">{item.value}</div>
                            <div className="text-xs font-bold uppercase tracking-widest text-neutral-500">{item.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
