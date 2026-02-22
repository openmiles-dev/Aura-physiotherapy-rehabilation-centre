"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const slides = [
    {
        image: "/images/hero-1.png",
        alt: "Physiotherapist helping patient with shoulder mobilization",
    },
    {
        image: "/images/hero-2.png",
        alt: "Modern spine alignment model in clinical setting",
    },
    {
        image: "/images/hero-3.png",
        alt: "Physiotherapist helping elderly patient walk confidently",
    },
];

export default function Hero() {
    const [current, setCurrent] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
    }, []);

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, [nextSlide]);

    return (
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background Carousel */}
            <div className="absolute inset-0">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"
                            }`}
                    >
                        <Image
                            src={slide.image}
                            alt={slide.alt}
                            fill
                            className="object-cover"
                            priority={index === 0}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
                    </div>
                ))}
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
                <div className="max-w-2xl">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
                        <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                        <span className="text-cream text-sm font-medium">
                            No Surgery • No Medicine • Pain Free
                        </span>
                    </div>

                    {/* Main Headline */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-slide-left">
                        Living with Pain{" "}
                        <span className="text-accent">isn&apos;t Necessary.</span>
                        <br />
                        <span className="text-cream/90">Let&apos;s Get You Moving Again.</span>
                    </h1>

                    {/* Sub-headline */}
                    <p className="text-base sm:text-lg md:text-xl text-cream/80 mb-8 leading-relaxed max-w-xl animate-fade-in">
                        Specialized care with international treatment standards right here
                        in <strong className="text-accent">Mattannur, Kannur</strong>.
                        Recovery starts with a conversation — and we&apos;re ready to listen.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
                        <a
                            href="https://wa.me/919563464656?text=Hi%20AURA,%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-primary font-bold px-8 py-4 rounded-full text-base shadow-xl hover:shadow-2xl transition-all duration-300 group"
                        >
                            Book Your First Visit
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#services"
                            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-medium px-8 py-4 rounded-full text-base backdrop-blur-sm transition-all duration-300"
                        >
                            Explore Our Services
                        </a>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-3 gap-4 mt-12 max-w-md animate-fade-in">
                        {[
                            { number: "10+", label: "Years Experience" },
                            { number: "5000+", label: "Happy Patients" },
                            { number: "6", label: "Specializations" },
                        ].map((stat, i) => (
                            <div key={i} className="text-center sm:text-left">
                                <div className="text-2xl sm:text-3xl font-bold text-accent">
                                    {stat.number}
                                </div>
                                <div className="text-xs sm:text-sm text-cream/70">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Carousel Controls */}
            <div className="absolute bottom-8 right-4 sm:right-8 z-20 flex items-center gap-3">
                <button
                    onClick={prevSlide}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all"
                    aria-label="Previous slide"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex gap-2">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${index === current
                                ? "w-8 bg-accent"
                                : "w-2 bg-white/40 hover:bg-white/60"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>

                <button
                    onClick={nextSlide}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all"
                    aria-label="Next slide"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10" />
        </section>
    );
}
