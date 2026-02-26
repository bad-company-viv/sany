import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const solutionData = [
    {
        title: "Mining Excellence",
        desc: "High-strength SRT series dump trucks and large scale excavators for overburden and ore transport.",
        stats: "20% More Frame Strength",
        image: "/products/product-portfolio-1.svg" // Placeholder, but styled
    },
    {
        title: "Wind Power",
        desc: "State-of-the-art 4MW wind turbines optimized for Indian wind regimes and 'Make in India' support.",
        stats: "1.6 GB Clean Power Secured",
        image: "/products/product-portfolio-3.svg"
    },
    {
        title: "Smart Infrastructure",
        desc: "Full asphalt batching plants, motor graders, and pavers for 24/7 road construction operations.",
        stats: "10.2M Max Paving Width",
        image: "/products/product-portfolio-2.svg"
    }
];

const Solutions = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".solution-item", {
                x: -50,
                opacity: 0,
                duration: 1,
                stagger: 0.3,
                ease: "power3.out"
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="bg-white min-h-screen pt-32 pb-24 px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-24 text-center text-dark">
                    Industry <span className="text-primary italic">Solutions</span>
                </h1>

                <div className="space-y-32">
                    {solutionData.map((sol, idx) => (
                        <div key={idx} className={`solution-item flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center opacity-0`}>
                            <div className="w-full lg:w-1/2">
                                <span className="text-primary font-black uppercase tracking-widest text-sm mb-4 block">Case 0{idx + 1}</span>
                                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 text-dark leading-none">{sol.title}</h2>
                                <p className="text-neutral-600 text-lg leading-relaxed mb-8">{sol.desc}</p>
                                <div className="bg-neutral-50 border border-neutral-100 p-6 rounded-lg inline-block shadow-sm">
                                    <p className="text-dark font-bold italic">{sol.stats}</p>
                                </div>
                            </div>
                            <div className="w-full lg:w-1/2 aspect-video bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-200 shadow-xl group">
                                <div className="w-full h-full p-12 bg-gradient-to-br from-primary/5 to-transparent flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                                    {/* Representational visual placeholder */}
                                    <div className="text-6xl opacity-5 font-black text-dark uppercase tracking-tighter">SANY Portfolio</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Solutions;
