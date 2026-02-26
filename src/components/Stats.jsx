import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const statsData = [
    { value: 150, suffix: '+', label: 'Countries Served', icon: '🌍' },
    { value: 90, suffix: 'k', label: 'Global Employees', icon: '👥' },
    { value: 400, suffix: '+', label: 'Service Centers', icon: '🛠️' },
    { value: 24, suffix: '/7', label: 'Customer Support', icon: '☎️' },
];

export const Stats = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.stats-content',
                { x: -50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        once: true
                    }
                }
            );

            gsap.fromTo('.stat-card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        once: true
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="bg-neutral-50 py-32 px-8 overflow-hidden relative z-20 border-t border-neutral-200">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="stats-content opacity-0">
                    <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.9] text-dark">
                        Global Impact. <br />
                        <span className="text-primary italic">Service Excellence.</span>
                    </h2>
                    <p className="text-neutral-600 text-lg mb-12 max-w-xl leading-relaxed">
                        With over two decades of presence in India, SANY has built an unshakeable foundation of trust through high-performance machinery and a 24/7 dedicated service network.
                    </p>

                    <ul className="space-y-4">
                        <li className="flex items-center text-neutral-700 font-medium">
                            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-4 text-xs font-bold">✓</span>
                            Global Spare Parts Network
                        </li>
                        <li className="flex items-center text-neutral-700 font-medium">
                            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-4 text-xs font-bold">✓</span>
                            Expert Technical Team
                        </li>
                        <li className="flex items-center text-neutral-700 font-medium">
                            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-4 text-xs font-bold">✓</span>
                            Comprehensive Warranty Programs
                        </li>
                    </ul>

                    <button className="mt-10 bg-primary hover:bg-red-700 text-white font-bold py-4 px-8 rounded shadow-lg shadow-primary/20 transition-all duration-300 transform hover:scale-105">
                        Explore Service Solutions
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                    {statsData.map((stat, idx) => (
                        <div key={idx} className="stat-card opacity-0 bg-white border border-neutral-100 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 group">
                            <div className="bg-primary/5 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                <span className="text-2xl">{stat.icon}</span>
                            </div>
                            <h3 className="text-4xl font-black text-dark mb-2 tracking-tighter group-hover:text-primary transition-colors">
                                {stat.value}{stat.suffix}
                            </h3>
                            <p className="text-xs uppercase font-bold tracking-widest text-neutral-400 group-hover:text-dark transition-colors">{stat.label}</p>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};
