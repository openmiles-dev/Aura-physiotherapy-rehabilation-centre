"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About Us", href: "#about" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
];

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "glass shadow-lg py-2"
                : "bg-white/95 py-3"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <a href="#home" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shadow-md group-hover:shadow-lg transition-shadow">
                            <Image
                                src="/images/aura-logo.png"
                                alt="AURA Logo"
                                width={48}
                                height={48}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-primary font-bold text-sm sm:text-lg leading-tight tracking-tight">
                                AURA
                            </span>
                            <span className="text-gray-medium text-[9px] sm:text-xs leading-tight hidden sm:block">
                                Physiotherapy & Rehabilitation
                            </span>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="px-4 py-2 text-sm font-medium text-gray-dark hover:text-primary rounded-lg hover:bg-primary/5 transition-all duration-200"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    {/* CTA Buttons */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        <a
                            href="https://wa.me/919563464656?text=Hi%20AURA,%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer"
                            className="hidden sm:flex items-center gap-2 px-3 py-2 text-primary text-sm font-medium hover:bg-primary/5 rounded-lg transition-all"
                        >
                            <Phone className="w-4 h-4" />
                            <span className="hidden md:inline">8075037201</span>
                        </a>
                        <a
                            href="https://wa.me/919563464656?text=Hi%20AURA,%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer"
                            className="bg-accent hover:bg-accent-dark text-primary font-semibold px-4 py-2.5 sm:px-6 sm:py-2.5 rounded-full text-sm shadow-md hover:shadow-lg transition-all duration-300 animate-pulse-glow"
                        >
                            Book Now
                        </a>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden p-2 text-primary hover:bg-primary/5 rounded-lg transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div
                    className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
                        }`}
                >
                    <nav className="flex flex-col gap-1 pb-4 border-t border-gray-100 pt-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="px-4 py-3 text-base font-medium text-gray-dark hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="https://wa.me/919563464656?text=Hi%20AURA,%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-3 text-primary font-medium"
                        >
                            <Phone className="w-4 h-4" />
                            8075037201
                        </a>
                    </nav>
                </div>
            </div>
        </header>
    );
}
