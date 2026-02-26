import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const About = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".animate-text", {
                y: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out"
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="bg-white min-h-screen pt-32 pb-24 px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 animate-text text-dark leading-none">
                        Quality Changes <br />
                        <span className="text-primary italic">The World</span>
                    </h1>
                    <div className="h-2 w-32 bg-primary animate-text"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div className="space-y-8 text-neutral-600 text-lg leading-relaxed">
                        <p className="animate-text font-medium">
                            SANY India was established in 2002 and has since grown into a powerhouse in the Indian heavy machinery sector. With our state-of-the-art manufacturing facility in Chakan, Pune, we are committed to the "Make in India" initiative.
                        </p>
                        <p className="animate-text font-medium">
                            Our presence in India spans across several key business verticals including Earthmoving, Lifting, Concrete, Road, Piling, and Port machinery. We believe in providing not just machines, but complete solutions that drive progress.
                        </p>
                        <div className="animate-text border-l-4 border-primary pl-8 py-4 bg-neutral-50 rounded-r-xl shadow-sm">
                            <p className="text-dark font-black italic text-xl">"To build first-class enterprises, to create first-class characters, and to make first-class contributions to society."</p>
                            <span className="text-neutral-400 text-sm mt-2 block font-bold">— SANY Corporate Mission</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 animate-text">
                        <div className="bg-white p-8 rounded-xl border border-neutral-100 shadow-sm hover:shadow-lg transition-shadow">
                            <h4 className="text-primary text-4xl font-black mb-2 tracking-tighter">20+</h4>
                            <p className="text-xs uppercase tracking-widest font-black text-dark">Years in India</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl border border-neutral-100 shadow-sm hover:shadow-lg transition-shadow">
                            <h4 className="text-primary text-4xl font-black mb-2 tracking-tighter">35+</h4>
                            <p className="text-xs uppercase tracking-widest font-black text-dark">Sales & Service Outlets</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl border border-neutral-100 shadow-sm hover:shadow-lg transition-shadow">
                            <h4 className="text-primary text-4xl font-black mb-2 tracking-tighter">2016</h4>
                            <p className="text-xs uppercase tracking-widest font-black text-dark">Mining Segment Entry</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl border border-neutral-100 shadow-sm hover:shadow-lg transition-shadow">
                            <h4 className="text-primary text-4xl font-black mb-2 tracking-tighter">#1</h4>
                            <p className="text-xs uppercase tracking-widest font-black text-dark">In Crawler Cranes</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
