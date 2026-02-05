import Link from "next/link";
import { Mail, Phone, Instagram, Linkedin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sharedContent } from "@/lib/content/shared";

export function Footer() {
    return (
        <footer className="bg-gray-950 text-white">
            {/* CTA Section */}
            <div className="border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Ready to Transform Your Business?
                        </h2>
                        <p className="text-gray-400 text-lg mb-8">
                            Let&apos;s discuss how we can help you achieve your goals with data-driven solutions.
                        </p>
                        <Button
                            asChild
                            size="lg"
                            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-violet-500/25 group"
                        >
                            <Link href="#contact">
                                Schedule a Free Consultation
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-block mb-4">
                            <span className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                                {sharedContent.companyName}
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                            Turning data into revenue with end-to-end analytics, development, and marketing solutions.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <a
                                href={`mailto:${sharedContent.contact.email}`}
                                className="flex items-center space-x-3 text-gray-400 hover:text-violet-400 transition-colors group"
                            >
                                <Mail className="w-4 h-4" />
                                <span className="text-sm">{sharedContent.contact.email}</span>
                            </a>
                            <a
                                href={`tel:${sharedContent.contact.phone}`}
                                className="flex items-center space-x-3 text-gray-400 hover:text-violet-400 transition-colors group"
                            >
                                <Phone className="w-4 h-4" />
                                <span className="text-sm">{sharedContent.contact.phone}</span>
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="flex space-x-4 mt-6">
                            <a
                                href={sharedContent.social.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-violet-600 hover:text-white transition-all"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a
                                href={sharedContent.social.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-violet-600 hover:text-white transition-all"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Footer Links */}
                    {sharedContent.footerLinks.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold text-white mb-4">{section.title}</h3>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-gray-400 hover:text-violet-400 text-sm transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Newsletter / Contact */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Stay Updated</h3>
                        <p className="text-gray-400 text-sm mb-4">
                            Get insights on data analytics, marketing, and business growth.
                        </p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-l-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                            />
                            <Button className="rounded-l-none bg-violet-600 hover:bg-violet-700">
                                <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                        <p className="text-gray-500 text-sm">
                            © {new Date().getFullYear()} {sharedContent.companyName}. All rights reserved.
                        </p>
                        <div className="flex space-x-6">
                            <Link
                                href="/privacy"
                                className="text-gray-500 hover:text-gray-400 text-sm transition-colors"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="/terms"
                                className="text-gray-500 hover:text-gray-400 text-sm transition-colors"
                            >
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
