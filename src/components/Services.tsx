"use client";

import Image from "next/image";
import { Bone, Brain, Baby, HeartHandshake, Flower2, ArrowRight } from "lucide-react";

const services = [
    {
        icon: Bone,
        title: "Orthopedic Rehab",
        subtitle: "Getting You Back on Your Feet",
        description:
            "Whether it's a stubborn backache, a creaky knee, or a frozen shoulder that's been holding you back — we've seen it all, and we've helped thousands recover.",
        conditions: [
            "Back & Neck Pain",
            "Knee Pain & Arthritis",
            "Disc Problems",
            "Frozen Shoulder",
            "Sports Injuries",
            "Tennis Elbow",
            "Post-Surgical Recovery",
        ],
        image: "/images/JUST IMG.png",
        color: "from-primary to-primary-light",
        bgColor: "bg-blue-50",
    },
    {
        icon: Brain,
        title: "Neuro Rehab",
        subtitle: "Restoring Movement, Rebuilding Hope",
        description:
            "After a stroke or neurological event, every small improvement is a big victory. We celebrate each one with you, guiding your recovery step by step.",
        conditions: [
            "Stroke (Pakshaghatham)",
            "Parkinson's Disease",
            "Bell's Palsy / Facial Palsy",
            "Spinal Cord Injury",
            "Muscular Dystrophy",
            "Head Injury",
            "Brachial Plexus Injury",
        ],
        image: "/images/JUST IMG7.png",
        color: "from-teal to-teal-light",
        bgColor: "bg-teal-50",
    },
    {
        icon: Baby,
        title: "Pediatric (Kids) Rehab",
        subtitle: "Helping Little Ones Reach Big Milestones",
        description:
            "Every child deserves the chance to play, run, and explore. Our gentle, playful approach makes therapy feel less like work and more like fun.",
        conditions: [
            "Cerebral Palsy",
            "Down Syndrome",
            "Developmental Delays",
            "Erb's Palsy",
            "Torticollis",
            "Spina Bifida",
        ],
        image: "/images/JUST IMG4.png",
        color: "from-accent-dark to-accent",
        bgColor: "bg-amber-50",
    },
    {
        icon: HeartHandshake,
        title: "Geriatric (Elderly) Care",
        subtitle: "Aging Gracefully, Moving Confidently",
        description:
            "Growing older doesn't mean slowing down. We help seniors maintain independence, improve balance, and stay active with dignity and care.",
        conditions: [
            "Balance Disorders",
            "Walking Difficulties",
            "Age-related Weakness",
            "Cerebellar Ataxia",
            "Incontinence",
            "Gait Training",
        ],
        image: "/images/JUST IMG10.png",
        color: "from-primary-light to-teal",
        bgColor: "bg-sky-50",
    },
    {
        icon: Flower2,
        title: "Women's Health",
        subtitle: "Care Designed Just For You",
        description:
            "From pregnancy to postpartum recovery, our female physiotherapists provide gentle, specialized care with complete privacy and understanding.",
        conditions: [
            "Pre-Natal Care",
            "Post-Natal Recovery",
            "Pelvic Floor Therapy",
            "Female Physio Guidance",
        ],
        image: "/images/JUST_IM11.png",
        color: "from-pink-500 to-rose-400",
        bgColor: "bg-pink-50",
    },
];

export default function Services() {
    return (
        <section
            id="services"
            className="py-16 sm:py-20 lg:py-24 bg-white relative"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="inline-block text-teal font-semibold text-sm tracking-widest uppercase mb-3">
                        Our Specializations
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
                        How We Can Help You{" "}
                        <span className="text-accent">Heal</span>
                    </h2>
                    <p className="text-gray-medium text-base sm:text-lg leading-relaxed">
                        We don&apos;t just treat symptoms — we look at the whole picture.
                        Every person is unique, and so is every recovery journey. Which area
                        needs attention today?
                    </p>
                </div>

                {/* Service Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`card-hover group rounded-2xl overflow-hidden border border-gray-100 bg-white shadow-sm ${index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                                }`}
                        >
                            {/* Card Image */}
                            <div className="relative h-48 sm:h-52 overflow-hidden">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div
                                    className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-70`}
                                />
                                <div className="absolute bottom-0 left-0 right-0 p-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-11 h-11 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                            <service.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white">
                                                {service.title}
                                            </h3>
                                            <p className="text-white/80 text-xs">{service.subtitle}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="p-5 sm:p-6">
                                <p className="text-gray-medium text-sm leading-relaxed mb-4">
                                    {service.description}
                                </p>

                                {/* Conditions */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {service.conditions.map((condition, i) => (
                                        <span
                                            key={i}
                                            className={`text-xs font-medium px-3 py-1.5 rounded-full ${service.bgColor} text-gray-dark`}
                                        >
                                            {condition}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href="https://wa.me/919563464656?text=Hi%20AURA,%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-teal transition-colors group/link"
                                >
                                    Book a Consultation
                                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sports Rehab Banner */}
                <div className="mt-10 sm:mt-12 bg-gradient-to-r from-primary to-primary-light rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
                    <div className="flex-1">
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                            🏃 Sports Injury? We&apos;ve Got You Covered.
                        </h3>
                        <p className="text-cream/80 text-sm sm:text-base leading-relaxed mb-4">
                            Ligament tears, meniscal injuries, ankle sprains, muscle cramps —
                            our sports rehab program is designed to get athletes and active
                            individuals back in the game, stronger than before.
                        </p>
                        <a
                            href="https://wa.me/919563464656?text=Hi%20AURA,%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-primary font-bold px-6 py-3 rounded-full text-sm transition-all duration-300 group"
                        >
                            Get Back in the Game
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                    <div className="relative w-full md:w-64 h-40 md:h-48 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                            src="/images/JUST IMG6.png"
                            alt="Sports physiotherapy rehabilitation"
                            fill
                            className="object-cover rounded-xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
