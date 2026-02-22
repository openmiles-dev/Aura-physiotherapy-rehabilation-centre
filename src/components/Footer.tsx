"use client";

import Image from "next/image";
import {
    Phone,
    Clock,
    MapPin,
    Mail,
    Instagram,
    Facebook,
    ArrowUp,
    Heart,
    MessageCircle,
} from "lucide-react";

const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Our Services", href: "#services" },
    { name: "Meet the Team", href: "#about" },
    { name: "Success Stories", href: "#testimonials" },
    { name: "Contact Us", href: "#contact" },
];

const serviceLinks = [
    "Orthopedic Rehab",
    "Neuro Rehab",
    "Pediatric Rehab",
    "Geriatric Care",
    "Women's Health",
    "Sports Injury Rehab",
    "Physio @ Home",
];

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const mapUrl =
        "https://www.google.com/maps/dir//Aura+Physiotherapy+Rehabilitation+Centre,+WHH5%2BQX3,+Kannur+-+Mattannur+-+Coorg+Rd,+Mattannur,+Kotheri,+Kerala+670702/@11.9341056,75.563008,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3ba4310002411e31:0x5229ca7025146671!2m2!1d75.5598707!2d11.9293939?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D";

    return (
        <>
            {/* Contact CTA Section */}
            <section
                id="contact"
                className="py-16 sm:py-20 bg-cream relative overflow-hidden"
            >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                        <span className="inline-block text-teal font-semibold text-sm tracking-widest uppercase mb-3">
                            Ready to Start Healing?
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
                            Your Recovery is Just a{" "}
                            <span className="text-accent">Phone Call</span> Away
                        </h2>
                        <p className="text-gray-medium text-base sm:text-lg leading-relaxed">
                            Don&apos;t let pain hold you back another day. Reach out to us, and
                            let&apos;s start your healing journey together.
                        </p>
                    </div>

                    {/* Contact Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
                        {/* Phone */}
                        <a
                            href="tel:8075037201"
                            className="card-hover bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <Phone className="w-7 h-7 text-white" />
                            </div>
                            <h4 className="text-primary font-bold mb-2">Call Us</h4>
                            <p className="text-gray-medium text-sm">8075037201</p>
                            <p className="text-gray-medium text-sm">7510844811</p>
                            <p className="text-gray-medium text-sm">7031119143</p>
                        </a>

                        {/* WhatsApp */}
                        <a
                            href="https://wa.me/919563464656?text=Hi%20AURA,%20I%20would%20like%20to%20book%20an%20appointment"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="card-hover bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <MessageCircle className="w-7 h-7 text-white" />
                            </div>
                            <h4 className="text-primary font-bold mb-2">WhatsApp</h4>
                            <p className="text-gray-medium text-sm">Chat with us directly</p>
                            <p className="text-green-600 text-sm font-medium mt-1">Message Now →</p>
                        </a>

                        {/* Working Hours */}
                        <div className="card-hover bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm group">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-dark to-accent flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <Clock className="w-7 h-7 text-primary" />
                            </div>
                            <h4 className="text-primary font-bold mb-2">Working Hours</h4>
                            <p className="text-gray-medium text-sm">Monday – Saturday</p>
                            <p className="text-primary font-semibold text-sm">
                                9:30 AM – 8:00 PM
                            </p>
                        </div>

                        {/* Location */}
                        <a
                            href={mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="card-hover bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal to-teal-light flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <MapPin className="w-7 h-7 text-white" />
                            </div>
                            <h4 className="text-primary font-bold mb-2">Visit Us</h4>
                            <p className="text-gray-medium text-sm">Mattannur, Kannur</p>
                            <p className="text-teal text-sm font-medium mt-1">
                                Get Directions →
                            </p>
                        </a>
                    </div>

                    {/* Google Map Embed */}
                    <div className="mt-10 sm:mt-12 rounded-2xl overflow-hidden shadow-lg border border-gray-100 max-w-5xl mx-auto">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.5!2d75.5598707!3d11.9293939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba4310002411e31%3A0x5229ca7025146671!2sAura%20Physiotherapy%20Rehabilitation%20Centre!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="300"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="AURA Physiotherapy Rehabilitation Centre Location"
                            className="w-full"
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                        {/* Brand */}
                        <div className="sm:col-span-2 lg:col-span-1">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-full overflow-hidden">
                                    <Image
                                        src="/images/aura-logo.png"
                                        alt="AURA Logo"
                                        width={48}
                                        height={48}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="font-bold text-lg">AURA</p>
                                    <p className="text-cream/60 text-xs">
                                        Physiotherapy & Rehabilitation
                                    </p>
                                </div>
                            </div>
                            <p className="text-cream/70 text-sm leading-relaxed mb-4 max-w-xs">
                                Restoring movement, rebuilding hope. Expert physiotherapy with
                                no surgery and no medicine — just science, care, and dedication.
                            </p>
                            <div className="flex gap-3">
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-accent hover:text-primary flex items-center justify-center transition-all duration-300"
                                    aria-label="Follow us on Instagram"
                                >
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-accent hover:text-primary flex items-center justify-center transition-all duration-300"
                                    aria-label="Follow us on Facebook"
                                >
                                    <Facebook className="w-5 h-5" />
                                </a>
                                <a
                                    href="mailto:info@auraphysio.in"
                                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-accent hover:text-primary flex items-center justify-center transition-all duration-300"
                                    aria-label="Email us"
                                >
                                    <Mail className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-bold text-accent mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                {quickLinks.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="text-cream/70 hover:text-accent text-sm transition-colors"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className="font-bold text-accent mb-4">Our Services</h4>
                            <ul className="space-y-2">
                                {serviceLinks.map((service) => (
                                    <li key={service}>
                                        <a
                                            href="#services"
                                            className="text-cream/70 hover:text-accent text-sm transition-colors"
                                        >
                                            {service}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 className="font-bold text-accent mb-4">Contact Us</h4>
                            <div className="space-y-3">
                                <div className="flex items-start gap-2 text-sm text-cream/70">
                                    <Phone className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                                    <div>
                                        <p>8075037201</p>
                                        <p>7510844811</p>
                                        <p>7031119143</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 text-sm text-cream/70">
                                    <Clock className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                                    <p>9:30 AM – 8:00 PM</p>
                                </div>
                                <div className="flex items-start gap-2 text-sm text-cream/70">
                                    <MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                                    <p>
                                        Kannur – Mattannur – Coorg Rd,
                                        <br />
                                        Mattannur, Kerala 670702
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                        <p className="text-cream/50 text-xs text-center sm:text-left">
                            © 2024 AURA Physiotherapy Rehabilitation Centre. All Rights
                            Reserved.
                        </p>
                        <p className="text-cream/50 text-xs flex items-center gap-1">
                            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" />{" "}
                            for better health
                        </p>
                    </div>
                </div>

                {/* Scroll to Top Button */}
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-accent hover:bg-accent-dark text-primary rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                    aria-label="Scroll to top"
                >
                    <ArrowUp className="w-5 h-5" />
                </button>
            </footer>
        </>
    );
}
