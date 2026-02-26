import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
    {
        id: 1,
        name: 'SY500C-10HD Excavator',
        img: '/products/SY500C-10HD-1.png',
    },
    {
        id: 2,
        name: 'SAC4500T7 Crane',
        img: '/products/SAC4500T7.png',
    },
    {
        id: 3,
        name: 'SRSC45H1 Reach Stacker',
        img: '/products/SRSC45V.png',
    },
    {
        id: 4,
        name: 'SCM2000C-8 Cold Planer',
        img: '/products/SCM2000C-8.png',
    },
    {
        id: 5,
        name: 'SKT105S Dump Truck',
        img: '/products/SKT105S.png',
    },
    {
        id: 6,
        name: 'SYG5283 Concrete Pump',
        img: '/products/SCM2000C-8.png', // Placeholder
    },
    {
        id: 7,
        name: 'SSR110C-10 Roller',
        img: '/products/SSR110C-1.png',
    },
    {
        id: 8,
        name: 'SKT110E Electric Truck',
        img: '/products/SKT105S.png', // Placeholder
    },
];

export const HorizontalScroll = () => {
    const containerRef = useRef(null);
    const slideWrapRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const totalWidth = slideWrapRef.current.scrollWidth;
            const viewportWidth = window.innerWidth;
            const amountToTranslate = totalWidth - viewportWidth;

            gsap.to(slideWrapRef.current, {
                x: -amountToTranslate,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: `+=${amountToTranslate}`,
                    scrub: 1,
                    pin: true,
                    invalidateOnRefresh: true,
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="bg-neutral-50 py-32 overflow-hidden relative z-10 border-t border-neutral-100">
            <div className="max-w-7xl mx-auto px-8 mb-20 text-center lg:text-left">
                <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6 text-dark leading-none">
                    Flagship <span className="text-primary italic">Series.</span>
                </h2>
                <div className="h-2 w-32 bg-primary mx-auto lg:mx-0"></div>
            </div>

            <div className="flex w-full overflow-hidden">
                <div
                    ref={slideWrapRef}
                    className="flex whitespace-nowrap pl-12 pr-[30vw] gap-12"
                >
                    {products.map((item, idx) => (
                        <div key={idx} className="equipment-card flex-shrink-0 w-[85vw] md:w-[600px] h-[500px] bg-white border border-neutral-200 rounded-3xl p-10 flex flex-col justify-between shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden relative group">
                            <div className="relative z-10 w-full mb-4">
                                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter mb-4 text-dark leading-none text-balance whitespace-normal">
                                    {item.name}
                                </h3>
                            </div>
                            <div className="relative z-10 w-full h-80 flex items-center justify-center">
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-2xl"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
