"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { sharedContent } from "@/lib/content/shared";
import { cn } from "@/lib/utils";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100"
                    : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <motion.span
                            className="text-xl md:text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent"
                            whileHover={{ scale: 1.02 }}
                        >
                            {sharedContent.companyName}
                        </motion.span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-1">
                        {/* Services Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setIsServicesOpen(true)}
                            onMouseLeave={() => setIsServicesOpen(false)}
                        >
                            <button
                                className={cn(
                                    "flex items-center space-x-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                                    isScrolled
                                        ? "text-gray-700 hover:text-violet-600 hover:bg-violet-50"
                                        : "text-gray-800 hover:text-violet-600 hover:bg-white/50"
                                )}
                            >
                                <span>Services</span>
                                <ChevronDown
                                    className={cn(
                                        "w-4 h-4 transition-transform duration-200",
                                        isServicesOpen && "rotate-180"
                                    )}
                                />
                            </button>

                            <AnimatePresence>
                                {isServicesOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute top-full left-0 w-64 mt-2 py-2 bg-white rounded-xl shadow-xl border border-gray-100"
                                    >
                                        {sharedContent.navigation.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                className="block px-4 py-2.5 text-sm text-gray-700 hover:text-violet-600 hover:bg-violet-50 transition-colors"
                                            >
                                                {item.label}
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden lg:block">
                        <Button
                            asChild
                            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300"
                        >
                            <Link href="#contact">Get Started</Link>
                        </Button>
                    </div>

                    {/* Mobile Menu */}
                    <Sheet>
                        <SheetTrigger asChild className="lg:hidden">
                            <Button variant="ghost" size="icon">
                                <Menu className="w-6 h-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[350px]">
                            <div className="flex flex-col h-full">
                                <div className="flex items-center justify-between mb-8">
                                    <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                                        {sharedContent.companyName}
                                    </span>
                                </div>

                                <nav className="flex flex-col space-y-1">
                                    <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Services
                                    </p>
                                    {sharedContent.navigation.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className="px-3 py-2.5 text-gray-700 hover:text-violet-600 hover:bg-violet-50 rounded-lg transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </nav>

                                <div className="mt-auto pt-8">
                                    <Button
                                        asChild
                                        className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white"
                                    >
                                        <Link href="#contact">Get Started</Link>
                                    </Button>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </motion.header>
    );
}
