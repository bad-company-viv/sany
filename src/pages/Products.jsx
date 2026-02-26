import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const productCategories = [
    {
        title: "Earthmoving",
        items: ["Mini Excavators (SY20U, SY27U, SY35U)", "Medium Excavators (SY210C, SY215C, SY225C)", "Heavy Duty Excavators (SY500C, SY980C)", "Wheeled Excavators"],
        icon: "🚜"
    },
    {
        title: "Hoisting Solutions",
        items: ["Truck Cranes (STC250, STC1600)", "All-Terrain Cranes (SAC2200S, SAC4500T)", "Crawler Cranes (SCC4000A, SCC1000A)", "Tower Cranes"],
        icon: "🏗️"
    },
    {
        title: "Concrete Machinery",
        items: ["Transit Mixers", "Batching Plants", "Concrete Pumps (SYG5283)", "Trailer & Line Pumps", "Placing Booms"],
        icon: "🏢"
    },
    {
        title: "Road Machinery",
        items: ["Motor Graders (STG170C, SMG200)", "Asphalt Pavers (SAP120C)", "Compactors & Rollers (SSR110C)", "Milling Machines (SCM2000C)"],
        icon: "🛣️"
    },
    {
        title: "Mining Equipment",
        items: ["Wide-body Dump Trucks (SKT105, SKT110)", "Rigid Dump Trucks (SRT55)", "Mining Excavators", "Electric Mining Trucks"],
        icon: "⛏️"
    },
    {
        title: "Port Machinery",
        items: ["Reach Stackers (SRSC45H1)", "Container Handlers", "RTG & RMG Cranes", "Heavy Duty Forklifts"],
        icon: "⛴️"
    },
    {
        title: "Foundation Solutions",
        items: ["Rotary Piling Rigs", "Diaphragm Wall Grabs", "Casing Oscillators"],
        icon: "🏗️"
    },
    {
        title: "Renewable Energy",
        items: ["Wind Turbine Generators", "Electric Wheel Loaders", "Electric Trucks", "Sustainability Solutions"],
        icon: "🌱"
    },
    {
        title: "Utility Machinery",
        items: ["Aerial Work Platforms", "Telehandlers", "Material Handlers", "Tunnel Roadheaders"],
        icon: "🛠️"
    }
];

const Products = () => {
    const pageRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".product-header", {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(".category-card", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: "top 85%"
                }
            });
        }, pageRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="bg-white min-h-screen pt-32 pb-24 px-8">
            <div className="max-w-7xl mx-auto">
                <div className="product-header mb-24 text-center lg:text-left">
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-dark leading-none">
                        Product <span className="text-primary italic">Portfolio</span>
                    </h1>
                    <p className="text-neutral-500 text-xl max-w-3xl leading-relaxed font-medium">
                        SANY offers an extensive and diverse global portfolio of heavy machinery, engineered for maximum reliability and uncompromising performance across earthmoving, lifting, concrete, road, mining, and port sectors.
                    </p>
                </div>

                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {productCategories.map((cat, idx) => (
                        <div key={idx} className="category-card bg-white border border-neutral-100 p-10 rounded-2xl hover:border-primary/50 transition-all duration-300 group shadow-sm hover:shadow-xl">
                            <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-300 inline-block bg-neutral-50 w-20 h-20 flex items-center justify-center rounded-2xl">{cat.icon}</div>
                            <h3 className="text-2xl font-black uppercase tracking-tighter mb-6 text-dark group-hover:text-primary transition-colors">{cat.title}</h3>
                            <ul className="space-y-4 mb-8">
                                {cat.items.map((item, iIdx) => (
                                    <li key={iIdx} className="text-neutral-500 border-l-2 border-neutral-100 pl-4 group-hover:border-primary/30 transition-colors font-medium">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <div className="pt-6 border-t border-neutral-50">
                                <button className="text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:text-dark transition-colors flex items-center">
                                    VIEW SERIES <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">→</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;
