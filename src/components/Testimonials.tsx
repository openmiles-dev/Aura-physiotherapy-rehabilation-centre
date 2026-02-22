"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Rajesh Menon",
        age: 42,
        condition: "Chronic Back Pain Recovery",
        rating: 5,
        quote:
            "For three years, my back pain made even sitting at my desk unbearable. After just 6 weeks at AURA, I'm pain-free and back to playing cricket with my son. The team didn't just fix my back — they gave me my life back.",
        location: "Mattannur",
        avatar: "RM",
        gradientFrom: "from-primary",
        gradientTo: "to-teal",
    },
    {
        name: "Lakshmikutty Amma",
        age: 68,
        condition: "Post-Stroke Mobility Recovery",
        rating: 5,
        quote:
            "After my stroke, I thought I would never walk independently again. The physiotherapists at AURA were so patient and encouraging. Today, I walk to the temple every morning on my own. They treated me like family, not just a patient.",
        location: "Kannur",
        avatar: "LA",
        gradientFrom: "from-teal",
        gradientTo: "to-teal-light",
    },
    {
        name: "Arjun Nair",
        age: 28,
        condition: "Sports Ligament Injury",
        rating: 5,
        quote:
            "I tore my ACL during a football match and was told I'd need surgery. The team at AURA suggested a conservative approach first, and it worked! Their sports rehab program got me back on the field in 4 months. Incredible dedication.",
        location: "Thalassery",
        avatar: "AN",
        gradientFrom: "from-accent-dark",
        gradientTo: "to-accent",
    },
    {
        name: "Priya Suresh",
        age: 34,
        condition: "Post-Pregnancy Recovery",
        rating: 5,
        quote:
            "The female physio team at AURA was a blessing during my postpartum recovery. They understood what I was going through and created a gentle, effective recovery program. I felt safe, heard, and truly cared for.",
        location: "Iritty",
        avatar: "PS",
        gradientFrom: "from-pink-500",
        gradientTo: "to-rose-400",
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
    }, []);

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 6000);
        return () => clearInterval(timer);
    }, [nextSlide]);

    return (
        <section
            id="testimonials"
            className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-primary via-primary-dark to-primary relative overflow-hidden"
        >
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
                        Patient Success Stories
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Don&apos;t Just Take Our Word For It.
                    </h2>
                    <p className="text-cream/70 text-base sm:text-lg leading-relaxed">
                        Hear from our recovered patients — real people who found relief, hope,
                        and a path back to the life they love.
                    </p>
                </div>

                {/* Testimonial Card */}
                <div className="max-w-3xl mx-auto relative">
                    <div className="relative overflow-hidden">
                        {testimonials.map((item, index) => (
                            <div
                                key={index}
                                className={`transition-all duration-500 ${index === current
                                        ? "opacity-100 translate-x-0"
                                        : "opacity-0 absolute inset-0 translate-x-full"
                                    }`}
                            >
                                <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 sm:p-8 lg:p-10">
                                    {/* Quote Icon */}
                                    <Quote className="w-10 h-10 text-accent/50 mb-4" />

                                    {/* Quote Text */}
                                    <p className="text-white text-base sm:text-lg leading-relaxed mb-6 italic">
                                        &ldquo;{item.quote}&rdquo;
                                    </p>

                                    {/* Stars */}
                                    <div className="flex gap-1 mb-4">
                                        {Array.from({ length: item.rating }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className="w-5 h-5 text-accent fill-accent"
                                            />
                                        ))}
                                    </div>

                                    {/* Patient Info */}
                                    <div className="flex items-center gap-4">
                                        <div
                                            className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.gradientFrom} ${item.gradientTo} flex items-center justify-center`}
                                        >
                                            <span className="text-white font-bold text-sm">
                                                {item.avatar}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="text-white font-semibold">{item.name}</p>
                                            <p className="text-accent text-sm">{item.condition}</p>
                                            <p className="text-cream/50 text-xs">{item.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button
                            onClick={prevSlide}
                            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrent(index)}
                                    className={`h-2 rounded-full transition-all duration-300 ${index === current
                                            ? "w-8 bg-accent"
                                            : "w-2 bg-white/30 hover:bg-white/50"
                                        }`}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextSlide}
                            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
