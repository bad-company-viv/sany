import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const solutionData = [
    {
        id: '01',
        title: "Mining Excellence",
        desc: "High-strength SRT series dump trucks and large scale excavators engineered for overburden and ore transport in India's most demanding mining environments.",
        stats: "20% More Frame Strength",
        img: "/products/SKT105S.png",
        tag: "Mining"
    },
    {
        id: '02',
        title: "Wind Power",
        desc: "State-of-the-art wind turbines optimized for Indian wind regimes and 'Make in India' support. SANY has secured 1.6 GW of clean power contracts in India.",
        stats: "1.6 GW Clean Power Secured",
        img: "/products/SAC4500T7.png",
        tag: "Renewable Energy"
    },
    {
        id: '03',
        title: "Smart Infrastructure",
        desc: "Full asphalt batching plants, motor graders, and pavers for 24/7 road construction operations. Powering India's fastest infrastructure buildout.",
        stats: "10.2M Max Paving Width",
        img: "/products/SSR110C-1.png",
        tag: "Road & Infrastructure"
    }
];

const Solutions = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.page-hero-content',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
            );
            gsap.from('.solution-item', {
                x: -50,
                opacity: 0,
                duration: 1,
                stagger: 0.25,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.solutions-grid',
                    start: 'top 80%',
                    once: true
                }
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="bg-white min-h-screen">

            {/* Dark Hero Banner */}
            <div className="bg-dark relative overflow-hidden pt-32 pb-24 px-8">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                <div className="max-w-7xl mx-auto page-hero-content">
                    <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-6 block">Industry Solutions</span>
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-white leading-none">
                        Built for <span className="text-primary italic">Every Sector.</span>
                    </h1>
                    <div className="h-1 w-24 bg-primary mb-8" />
                    <p className="text-neutral-400 text-xl max-w-3xl leading-relaxed font-medium">
                        From underground mining to offshore ports and renewable energy — SANY engineers complete, end-to-end solutions tailored to India's most critical industries.
                    </p>
                </div>
            </div>

            {/* Solutions */}
            <div className="bg-white py-24 px-8">
                <div className="max-w-7xl mx-auto solutions-grid space-y-32">
                    {solutionData.map((sol, idx) => (
                        <div key={idx} className={`solution-item flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}>
                            {/* Text */}
                            <div className="w-full lg:w-1/2">
                                <span className="text-primary font-black uppercase tracking-[0.25em] text-xs mb-3 block">{sol.tag}</span>
                                <div className="text-7xl font-black text-primary/10 tracking-tighter leading-none mb-4">{sol.id}</div>
                                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 text-dark leading-none">{sol.title}</h2>
                                <p className="text-neutral-600 text-lg leading-relaxed mb-8 font-medium">{sol.desc}</p>

                                <div className="flex items-center gap-6">
                                    <div className="border-l-4 border-primary pl-6 py-3 bg-neutral-50 rounded-r-xl shadow-sm flex-1">
                                        <p className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-1">Key Achievement</p>
                                        <p className="text-dark font-black italic text-lg">{sol.stats}</p>
                                    </div>
                                    <button className="bg-primary text-white font-black uppercase tracking-widest text-xs px-6 py-4 rounded-xl hover:bg-dark transition-all duration-300 shadow-lg shadow-primary/20 hover:scale-105 shrink-0">
                                        Enquire →
                                    </button>
                                </div>
                            </div>

                            {/* Visual */}
                            <div className="w-full lg:w-1/2 aspect-video bg-dark rounded-2xl overflow-hidden border border-neutral-200 shadow-xl group relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-dark z-0" />
                                <div className="absolute inset-0 flex items-center justify-center p-8 z-10">
                                    <img
                                        src={sol.img}
                                        alt={sol.title}
                                        className="max-h-full max-w-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-dark/80 to-transparent">
                                    <span className="text-xs font-black uppercase tracking-widest text-white/60">{sol.tag}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom CTA */}
            <div className="bg-dark py-24 px-8 border-t border-white/5">
                <div className="max-w-7xl mx-auto text-center">
                    <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-4 block">Ready to Start?</span>
                    <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-8 leading-none">
                        Find the Right <span className="text-primary italic">Solution.</span>
                    </h2>
                    <p className="text-neutral-400 text-lg max-w-2xl mx-auto mb-12 font-medium">
                        Our experts are ready to match you with the right SANY equipment for your specific project requirements.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-primary hover:bg-red-700 text-white font-black uppercase tracking-widest text-sm px-10 py-5 rounded-xl transition-all duration-300 hover:scale-105 shadow-xl shadow-primary/30">
                            Request a Quote →
                        </button>
                        <a href="tel:18002093337" className="bg-white/5 border border-white/15 text-white font-black uppercase tracking-widest text-sm px-10 py-5 rounded-xl hover:bg-white/10 transition-all duration-300">
                            Call 1800-209-3337
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Solutions;
