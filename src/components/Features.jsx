import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = [
    { id: '01', title: 'Excavators', img: '/products/SY500C-10HD-1.png', link: '/products#excavators' },
    { id: '02', title: 'Lifting Solutions', img: '/products/SAC4500T7.png', link: '/products#cranes' },
    { id: '03', title: 'Concrete Machinery', img: '/products/SCM2000C-8.png', link: '/products#concrete' },
    { id: '04', title: 'Road Machinery', img: '/products/SSR110C-1.png', link: '/products#road' },
    { id: '05', title: 'Mining Equipment', img: '/products/SKT105S.png', link: '/products#mining' },
    { id: '06', title: 'Port Machinery', img: '/products/SRSC45V.png', link: '/products#port' },
    { id: '07', title: 'Foundation Solutions', img: '/products/SY500C-10HD-1.png', link: '/products#foundation' }, // Placeholder img
    { id: '08', title: 'Renewable Energy', img: '/products/SKT105S.png', link: '/products#renewable' }, // Placeholder img
];

export const Features = () => {
    const gridRef = useRef(null);
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.features-title',
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                        once: true
                    }
                }
            );

            gsap.fromTo('.category-card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 80%',
                        once: true
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="bg-white py-32 px-8 overflow-hidden relative z-20 border-t border-neutral-100">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="features-title opacity-0">
                        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-dark">
                            Product <span className="text-primary italic">Portfolio</span>
                        </h2>
                        <div className="h-1.5 w-24 bg-primary mb-6"></div>
                        <p className="text-neutral-600 max-w-xl text-lg font-medium">
                            Explore SANY's world-class range of high-performance machinery, engineered to deliver unparalleled productivity across every major industrial sector.
                        </p>
                    </div>
                </div>

                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((cat, idx) => (
                        <a
                            href={cat.link}
                            key={idx}
                            className="category-card opacity-0 group block bg-white border border-neutral-100 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 relative shadow-sm hover:shadow-xl"
                        >
                            <div className="aspect-[4/3] w-full bg-neutral-50 p-6 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent opacity-60 z-10"></div>
                                <img
                                    src={cat.img}
                                    alt={cat.title}
                                    className="w-full h-full object-contain relative z-20 transform transition-transform duration-500 group-hover:scale-110 drop-shadow-xl"
                                />
                            </div>
                            <div className="p-6 relative z-30">
                                <div className="text-primary text-xl mb-2 font-black tracking-tighter">{cat.id}</div>
                                <h3 className="text-xl font-black uppercase tracking-tighter mb-3 text-dark group-hover:text-primary transition-colors leading-tight">{cat.title}</h3>
                                <div className="flex items-center text-[10px] font-black text-neutral-400 tracking-[0.2em] uppercase">
                                    EXPLORE <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">→</span>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};
