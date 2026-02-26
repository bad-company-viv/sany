import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Support = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".support-header", {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="bg-white min-h-screen pt-32 pb-24 px-8">
            <div className="max-w-7xl mx-auto">
                <div className="support-header text-center mb-28">
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-dark leading-none">
                        Service & <span className="text-primary italic">Support</span>
                    </h1>
                    <p className="text-neutral-600 text-xl max-w-2xl mx-auto leading-relaxed font-medium">
                        Unmatched 24/7 technical support and a nationwide spare parts network, ensuring your equipment never stops.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    <div className="bg-white p-10 border border-neutral-100 rounded-2xl shadow-sm hover:shadow-xl transition-all">
                        <h4 className="text-primary font-black uppercase tracking-widest text-xs mb-4">Support Hub</h4>
                        <h3 className="text-2xl font-black mb-6 uppercase text-dark tracking-tighter">Service Network</h3>
                        <p className="text-neutral-500 mb-8 lowercase font-medium">Experience our rapid response system with 35+ specialized sales & service outlets across India.</p>
                        <button className="bg-primary text-white font-black py-4 px-8 rounded-lg uppercase text-xs tracking-widest hover:bg-dark transition-all shadow-lg shadow-primary/20">Find a Center</button>
                    </div>

                    <div className="bg-white p-10 border border-neutral-100 rounded-2xl shadow-sm hover:shadow-xl transition-all">
                        <h4 className="text-primary font-black uppercase tracking-widest text-xs mb-4">Logistics</h4>
                        <h3 className="text-2xl font-black mb-6 uppercase text-dark tracking-tighter">Spare Parts</h3>
                        <p className="text-neutral-500 mb-8 lowercase font-medium">A global logistics network and localized warehousing ensure that critical components are available when you need them.</p>
                        <button className="bg-neutral-900 text-white font-black py-4 px-8 rounded-lg uppercase text-xs tracking-widest hover:bg-black transition-all">Order Parts</button>
                    </div>

                    <div className="bg-white p-10 border border-neutral-100 rounded-2xl shadow-sm hover:shadow-xl transition-all">
                        <h4 className="text-primary font-black uppercase tracking-widest text-xs mb-4">Training</h4>
                        <h3 className="text-2xl font-black mb-6 uppercase text-dark tracking-tighter">Technical Center</h3>
                        <p className="text-neutral-500 mb-8 lowercase font-medium">Our Chakan-based training center provides world-class instruction for operators and maintenance technicians.</p>
                        <button className="bg-neutral-900 text-white font-black py-4 px-8 rounded-lg uppercase text-xs tracking-widest hover:bg-black transition-all">Learn More</button>
                    </div>
                </div>

                <div className="bg-neutral-50 border border-neutral-100 p-12 rounded-3xl flex flex-col lg:flex-row items-center justify-between shadow-sm">
                    <div className="mb-8 lg:mb-0">
                        <h2 className="text-3xl font-black uppercase tracking-tighter mb-2 text-dark">Need Immediate Assistance?</h2>
                        <p className="text-neutral-600 font-medium">Our 24x7 Customer Care line is always active.</p>
                    </div>
                    <div className="text-4xl md:text-5xl font-black text-primary tracking-tighter">
                        1800-209-3337
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Support;
