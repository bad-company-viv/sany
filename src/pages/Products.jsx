import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const productCategories = [
    {
        id: '01',
        title: "Earthmoving",
        items: ["Mini Excavators (SY20U, SY27U, SY35U)", "Medium Excavators (SY210C, SY215C, SY225C)", "Heavy Duty Excavators (SY500C, SY980C)", "Wheeled Excavators"],
    },
    {
        id: '02',
        title: "Hoisting Solutions",
        items: ["Truck Cranes (STC250, STC1600)", "All-Terrain Cranes (SAC2200S, SAC4500T)", "Crawler Cranes (SCC4000A, SCC1000A)", "Tower Cranes"],
    },
    {
        id: '03',
        title: "Concrete Machinery",
        items: ["Transit Mixers", "Batching Plants", "Concrete Pumps (SYG5283)", "Trailer & Line Pumps", "Placing Booms"],
    },
    {
        id: '04',
        title: "Road Machinery",
        items: ["Motor Graders (STG170C, SMG200)", "Asphalt Pavers (SAP120C)", "Compactors & Rollers (SSR110C)", "Milling Machines (SCM2000C)"],
    },
    {
        id: '05',
        title: "Mining Equipment",
        items: ["Wide-body Dump Trucks (SKT105, SKT110)", "Rigid Dump Trucks (SRT55)", "Mining Excavators", "Electric Mining Trucks"],
    },
    {
        id: '06',
        title: "Port Machinery",
        items: ["Reach Stackers (SRSC45H1)", "Container Handlers", "RTG & RMG Cranes", "Heavy Duty Forklifts"],
    },
    {
        id: '07',
        title: "Foundation Solutions",
        items: ["Rotary Piling Rigs", "Diaphragm Wall Grabs", "Casing Oscillators"],
    },
    {
        id: '08',
        title: "Renewable Energy",
        items: ["Wind Turbine Generators", "Electric Wheel Loaders", "Electric Trucks", "Sustainability Solutions"],
    },
    {
        id: '09',
        title: "Utility Machinery",
        items: ["Aerial Work Platforms", "Telehandlers", "Material Handlers", "Tunnel Roadheaders"],
    }
];

const Products = () => {
    const pageRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Hero animation
            gsap.fromTo('.page-hero-content',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
            );
            // Grid animation
            gsap.from('.category-card', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.08,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 85%',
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
                {/* Background accent */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

                <div className="max-w-7xl mx-auto page-hero-content">
                    <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-6 block">Product Portfolio</span>
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-white leading-none">
                        Our <span className="text-primary italic">Machinery.</span>
                    </h1>
                    <div className="h-1 w-24 bg-primary mb-8" />
                    <p className="text-neutral-400 text-xl max-w-3xl leading-relaxed font-medium">
                        SANY offers an extensive and diverse global portfolio of heavy machinery, engineered for maximum reliability and uncompromising performance across earthmoving, lifting, concrete, road, mining, and port sectors.
                    </p>

                    {/* Quick stats */}
                    <div className="flex flex-wrap gap-12 mt-16 pt-12 border-t border-white/10">
                        {[
                            { value: '300+', label: 'Product Models' },
                            { value: '9', label: 'Business Verticals' },
                            { value: '150+', label: 'Countries Served' },
                            { value: '35+', label: 'India Service Outlets' },
                        ].map((s, i) => (
                            <div key={i}>
                                <div className="text-4xl font-black text-primary tracking-tighter">{s.value}</div>
                                <div className="text-xs font-black uppercase tracking-widest text-neutral-500 mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Products Grid */}
            <div className="bg-white py-24 px-8">
                <div className="max-w-7xl mx-auto">
                    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {productCategories.map((cat, idx) => (
                            <div key={idx} className="category-card bg-white border border-neutral-100 p-10 rounded-2xl hover:border-primary/40 transition-all duration-300 group shadow-sm hover:shadow-xl">
                                <div className="flex items-center justify-between mb-8">
                                    <span className="text-4xl font-black text-primary/20 tracking-tighter group-hover:text-primary/40 transition-colors">{cat.id}</span>
                                    <div className="w-8 h-8 rounded-full bg-primary/5 group-hover:bg-primary transition-colors duration-300 flex items-center justify-center">
                                        <span className="text-primary group-hover:text-white transition-colors text-sm font-black">→</span>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-black uppercase tracking-tighter mb-6 text-dark group-hover:text-primary transition-colors">{cat.title}</h3>
                                <ul className="space-y-3 mb-8">
                                    {cat.items.map((item, iIdx) => (
                                        <li key={iIdx} className="text-neutral-500 border-l-2 border-neutral-100 pl-4 group-hover:border-primary/30 transition-colors font-medium text-sm">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <div className="pt-6 border-t border-neutral-100">
                                    <button className="text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:text-dark transition-colors flex items-center gap-2">
                                        VIEW SERIES <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;
