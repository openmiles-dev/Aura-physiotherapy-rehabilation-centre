"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Home, UserCheck, Zap, Shield, Clock, HeartPulse, ChevronLeft, ChevronRight } from "lucide-react";

const highlights = [
    {
        icon: Home,
        title: "Physiotherapy @ Home",
        description:
            "Can't make it to our clinic? No worries — we bring expert recovery right to your doorstep. Therapy tailored to your daily life, in the comfort of your own space.",
        color: "from-teal to-teal-dark",
        bgColor: "bg-teal/5",
        borderColor: "border-teal/20",
        iconBg: "bg-teal/10",
    },
    {
        icon: UserCheck,
        title: "Female Physiotherapists Available",
        description:
            "We understand your comfort matters. Our dedicated female physiotherapists provide expert care with privacy and sensitivity, so you can focus entirely on your recovery.",
        color: "from-primary to-primary-light",
        bgColor: "bg-primary/5",
        borderColor: "border-primary/20",
        iconBg: "bg-primary/10",
    },
    {
        icon: Zap,
        title: "Pain-Free Approaches",
        description:
            "Advanced manual therapy, dry needling, and modern techniques that prioritize your comfort. We believe healing shouldn't hurt — and we prove it every day.",
        color: "from-accent-dark to-accent",
        bgColor: "bg-accent/5",
        borderColor: "border-accent/20",
        iconBg: "bg-accent/10",
    },
    {
        icon: Shield,
        title: "No Surgery, No Medicine",
        description:
            "Our philosophy is simple: your body has the power to heal. We use international treatment standards to help you recover naturally, without invasive procedures.",
        color: "from-teal-dark to-teal-light",
        bgColor: "bg-teal/5",
        borderColor: "border-teal/20",
        iconBg: "bg-teal/10",
    },
    {
        icon: Clock,
        title: "Flexible Timings",
        description:
            "Open 9:30 AM to 8:00 PM, because recovery shouldn't wait. We work around your schedule with appointments that fit your routine.",
        color: "from-primary-light to-primary",
        bgColor: "bg-primary/5",
        borderColor: "border-primary/20",
        iconBg: "bg-primary/10",
    },
    {
        icon: HeartPulse,
        title: "International Standards",
        description:
            "Evidence-based treatment protocols used in the world's best rehabilitation centres, now available right here in Mattannur. You deserve nothing less.",
        color: "from-accent to-accent-dark",
        bgColor: "bg-accent/5",
        borderColor: "border-accent/20",
        iconBg: "bg-accent/10",
    },
];

export default function WhyChoose() {
    const [current, setCurrent] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const goTo = useCallback(
        (index: number) => {
            setCurrent(index);
            if (scrollRef.current) {
                const cardWidth = scrollRef.current.scrollWidth / highlights.length;
                scrollRef.current.scrollTo({ left: cardWidth * index, behavior: "smooth" });
            }
        },
        []
    );

    const next = () => goTo((current + 1) % highlights.length);
    const prev = () => goTo((current - 1 + highlights.length) % highlights.length);

    // Auto-play on mobile
    useEffect(() => {
        if (!isMobile) return;
        const timer = setInterval(() => {
            setCurrent((prev) => {
                const next = (prev + 1) % highlights.length;
                if (scrollRef.current) {
                    const cardWidth = scrollRef.current.scrollWidth / highlights.length;
                    scrollRef.current.scrollTo({ left: cardWidth * next, behavior: "smooth" });
                }
                return next;
            });
        }, 4000);
        return () => clearInterval(timer);
    }, [isMobile]);

    // Sync scroll position with indicator on manual swipe
    useEffect(() => {
        const el = scrollRef.current;
        if (!el || !isMobile) return;
        const handleScroll = () => {
            const cardWidth = el.scrollWidth / highlights.length;
            const index = Math.round(el.scrollLeft / cardWidth);
            setCurrent(index);
        };
        el.addEventListener("scroll", handleScroll, { passive: true });
        return () => el.removeEventListener("scroll", handleScroll);
    }, [isMobile]);

    return (
        <section className="py-16 sm:py-20 lg:py-24 bg-warm-white relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
                    <span className="inline-block text-teal font-semibold text-sm tracking-widest uppercase mb-3">
                        Why Patients Trust Us
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
                        Why Choose <span className="text-accent">AURA</span>?
                    </h2>
                    <p className="text-gray-medium text-base sm:text-lg leading-relaxed">
                        We&apos;re not just another clinic. We&apos;re your partners in
                        healing — with care that feels personal because it truly is.
                    </p>
                </div>

                {/* Mobile Carousel */}
                <div className="md:hidden relative">
                    <div
                        ref={scrollRef}
                        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
                    >
                        {highlights.map((item, index) => (
                            <div
                                key={index}
                                className={`snap-center flex-shrink-0 w-[85vw] ${item.bgColor} ${item.borderColor} border rounded-2xl p-6 relative group`}
                            >
                                <div
                                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 shadow-lg`}
                                >
                                    <item.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-gray-medium text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Mobile Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-4">
                        <button
                            onClick={prev}
                            className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all"
                            aria-label="Previous"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div className="flex gap-1.5">
                            {highlights.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goTo(index)}
                                    className={`h-2 rounded-full transition-all duration-300 ${index === current
                                            ? "w-6 bg-accent"
                                            : "w-2 bg-primary/20 hover:bg-primary/30"
                                        }`}
                                    aria-label={`Go to card ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all"
                            aria-label="Next"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Desktop Grid */}
                <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {highlights.map((item, index) => (
                        <div
                            key={index}
                            className={`card-hover ${item.bgColor} ${item.borderColor} border rounded-2xl p-6 sm:p-8 relative group cursor-default`}
                        >
                            <div
                                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                            >
                                <item.icon className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-3">
                                {item.title}
                            </h3>
                            <p className="text-gray-medium text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
