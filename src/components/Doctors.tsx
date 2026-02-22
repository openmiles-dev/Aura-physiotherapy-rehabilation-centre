"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { Award, GraduationCap, Stethoscope, ChevronLeft, ChevronRight } from "lucide-react";

const doctors = [
    {
        name: "Dr. Anand Kumar",
        title: "Senior Physiotherapist & Founder",
        qualification: "BPT, MPT (Ortho), MIAP",
        specialization: "Orthopedic & Sports Rehab",
        experience: "10+ Years of Clinical Experience",
        bio: "Dr. Anand believes in a patient-first approach, combining international rehabilitation techniques with a personal touch. He has successfully treated thousands of patients across orthopedic, neuro, and sports conditions.",
        gradient: "from-primary to-teal",
        image: "/images/doctor-male.png",
    },
    {
        name: "Dr. Fathima Rasheed",
        title: "Lead Physiotherapist — Women's & Pediatric Health",
        qualification: "BPT, MPT (Neuro), MIAP",
        specialization: "Neuro & Women's Health Rehab",
        experience: "8+ Years of Clinical Experience",
        bio: "Dr. Fathima brings warmth and expertise to every session. Specializing in neurological rehabilitation and women's health, she creates a safe, empowering space for patients of all ages.",
        gradient: "from-teal to-teal-light",
        image: "/images/doctor-female.png",
    },
];

function DoctorCard({ doctor }: { doctor: (typeof doctors)[0] }) {
    return (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            {/* Top Gradient Banner */}
            <div className={`bg-gradient-to-r ${doctor.gradient} h-32 relative`}>
                <div className="absolute -bottom-12 left-6">
                    <div className="w-24 h-24 rounded-2xl bg-white shadow-xl overflow-hidden border-4 border-white">
                        <Image
                            src={doctor.image}
                            alt={doctor.name}
                            width={96}
                            height={96}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="pt-16 px-6 pb-6">
                <h3 className="text-xl font-bold text-primary">{doctor.name}</h3>
                <p className="text-teal font-medium text-sm mt-1">{doctor.title}</p>
                <p className="text-gray-medium text-xs mt-1 italic">
                    {doctor.qualification}
                </p>

                <p className="text-gray-medium text-sm leading-relaxed mt-4">
                    {doctor.bio}
                </p>

                {/* Info Tags */}
                <div className="flex flex-col gap-2 mt-5">
                    <div className="flex items-center gap-2 text-sm text-gray-dark">
                        <Stethoscope className="w-4 h-4 text-teal flex-shrink-0" />
                        <span>{doctor.specialization}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-dark">
                        <GraduationCap className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{doctor.experience}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-dark">
                        <Award className="w-4 h-4 text-accent-dark flex-shrink-0" />
                        <span>Member, Indian Association of Physiotherapists</span>
                    </div>
                </div>

                <a
                    href="https://wa.me/919563464656?text=Hi%20AURA,%20I%20would%20like%20to%20book%20an%20appointment"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-5 inline-flex items-center justify-center w-full py-3 bg-gradient-to-r ${doctor.gradient} text-white font-semibold rounded-xl text-sm hover:opacity-90 transition-opacity`}
                >
                    Book Appointment
                </a>
            </div>
        </div>
    );
}

export default function Doctors() {
    const [current, setCurrent] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const goTo = useCallback((index: number) => {
        setCurrent(index);
        if (scrollRef.current) {
            const cardWidth = scrollRef.current.scrollWidth / doctors.length;
            scrollRef.current.scrollTo({ left: cardWidth * index, behavior: "smooth" });
        }
    }, []);

    const next = () => goTo((current + 1) % doctors.length);
    const prev = () => goTo((current - 1 + doctors.length) % doctors.length);

    // Auto-play on mobile
    useEffect(() => {
        if (!isMobile) return;
        const timer = setInterval(() => {
            setCurrent((prev) => {
                const nextIdx = (prev + 1) % doctors.length;
                if (scrollRef.current) {
                    const cardWidth = scrollRef.current.scrollWidth / doctors.length;
                    scrollRef.current.scrollTo({ left: cardWidth * nextIdx, behavior: "smooth" });
                }
                return nextIdx;
            });
        }, 5000);
        return () => clearInterval(timer);
    }, [isMobile]);

    // Sync scroll with indicator
    useEffect(() => {
        const el = scrollRef.current;
        if (!el || !isMobile) return;
        const handleScroll = () => {
            const cardWidth = el.scrollWidth / doctors.length;
            const index = Math.round(el.scrollLeft / cardWidth);
            setCurrent(index);
        };
        el.addEventListener("scroll", handleScroll, { passive: true });
        return () => el.removeEventListener("scroll", handleScroll);
    }, [isMobile]);

    return (
        <section
            id="about"
            className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-cream relative overflow-hidden"
        >
            {/* Decorative Elements */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
            <div className="absolute bottom-20 right-10 w-48 h-48 bg-teal/10 rounded-full blur-2xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="inline-block text-teal font-semibold text-sm tracking-widest uppercase mb-3">
                        Your Healing Team
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
                        Meet the <span className="text-accent">Experts</span> Behind Your
                        Recovery
                    </h2>
                    <p className="text-gray-medium text-base sm:text-lg leading-relaxed">
                        Experienced, compassionate, and constantly learning — our doctors
                        don&apos;t just treat you, they truly understand what you&apos;re going
                        through.
                    </p>
                </div>

                {/* Mobile Carousel */}
                <div className="md:hidden relative">
                    <div
                        ref={scrollRef}
                        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
                    >
                        {doctors.map((doctor, index) => (
                            <div key={index} className="snap-center flex-shrink-0 w-[85vw]">
                                <DoctorCard doctor={doctor} />
                            </div>
                        ))}
                    </div>

                    {/* Navigation Dots */}
                    <div className="flex items-center justify-center gap-4 mt-4">
                        <button
                            onClick={prev}
                            className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all"
                            aria-label="Previous doctor"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div className="flex gap-2">
                            {doctors.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goTo(index)}
                                    className={`h-2 rounded-full transition-all duration-300 ${index === current
                                            ? "w-8 bg-accent"
                                            : "w-2 bg-primary/20 hover:bg-primary/30"
                                        }`}
                                    aria-label={`Go to doctor ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all"
                            aria-label="Next doctor"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Desktop Grid */}
                <div className="hidden md:grid grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {doctors.map((doctor, index) => (
                        <div key={index} className="card-hover">
                            <DoctorCard doctor={doctor} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
