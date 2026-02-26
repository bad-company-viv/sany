import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
    const sectionRef = useRef(null);
    const bgRef = useRef(null);
    const contentRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const btnsRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Background Parallax: Moves slower than the scroll
            gsap.fromTo(bgRef.current,
                { y: "-10%" },
                {
                    y: "10%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: true,
                    }
                }
            );

            // Content Parallax: Moves faster/different than background
            gsap.fromTo(contentRef.current,
                { y: 0, opacity: 1 },
                {
                    y: -100,
                    opacity: 0,
                    ease: "power1.in",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: true,
                    }
                }
            );

            // Zoom effect on background (separate for clarity or combined)
            gsap.to(bgRef.current, {
                scale: 1.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                }
            });

            // Initial load animation
            const loadTl = gsap.timeline();
            loadTl.fromTo(titleRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
            )
                .fromTo(subtitleRef.current,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
                    "-=0.6"
                )
                .fromTo(btnsRef.current,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
                    "-=0.6"
                );

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-dark flex items-center justify-center">
            {/* Background with Parallax */}
            <div
                ref={bgRef}
                className="absolute inset-0 z-0 h-[140%] w-full"
                style={{
                    backgroundImage: 'url("/hero.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    top: '-20%' // offset for parallax margin
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/40 to-dark/90 px-8"></div>
            </div>

            {/* Content */}
            <div ref={contentRef} className="relative z-10 text-center px-4 max-w-4xl pt-24">
                <h1 ref={titleRef} className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter uppercase leading-[1.1]">
                    Quality Changes <br />
                    <span className="text-primary italic">the World.</span>
                </h1>
                <p ref={subtitleRef} className="text-lg md:text-xl text-neutral-400 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
                    Industry-leading heavy machinery designed for extreme reliability, uncompromising performance, and maximum efficiency. Every project. Everywhere.
                </p>
                <div ref={btnsRef} className="flex flex-col sm:flex-row gap-8 justify-center mt-8">
                    <button className="bg-primary hover:bg-red-700 text-white px-12 py-6 rounded-lg font-black text-xl transition-all duration-300 transform hover:scale-105 shadow-xl shadow-primary/30 uppercase tracking-widest">
                        View Machinery
                    </button>
                    <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 px-12 py-6 rounded-lg font-black text-xl transition-all duration-300 uppercase tracking-widest">
                        Discover Solutions
                    </button>
                </div>
            </div>
        </section>
    );
};
