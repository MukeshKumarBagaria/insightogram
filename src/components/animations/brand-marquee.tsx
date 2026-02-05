"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const brands = [
    { src: "/brands/brand-1.avif", alt: "Brand 1" },
    { src: "/brands/brand-2.avif", alt: "Brand 2" },
    { src: "/brands/brand-3.avif", alt: "Brand 3" },
    { src: "/brands/brand-4.avif", alt: "Brand 4" },
    { src: "/brands/brand-5.avif", alt: "Brand 5" },
    { src: "/brands/brand-6.avif", alt: "Brand 6" },
];

export function BrandMarquee() {
    return (
        <div className="relative overflow-hidden py-8">
            {/* Gradient overlays for smooth fade effect */}
            <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent z-10" />

            <motion.div
                className="flex items-center gap-12 md:gap-20"
                animate={{
                    x: [0, -50 * brands.length * 2],
                }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 20,
                        ease: "linear",
                    },
                }}
            >
                {/* Double the brands for seamless loop */}
                {[...brands, ...brands, ...brands, ...brands].map((brand, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 h-12 md:h-16 w-28 md:w-36 relative grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
                    >
                        <Image
                            src={brand.src}
                            alt={brand.alt}
                            fill
                            className="object-contain"
                        />
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

export function BrandGrid() {
    return (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 items-center justify-items-center">
            {brands.map((brand, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, filter: "grayscale(0)" }}
                    className="h-12 md:h-16 w-28 md:w-36 relative grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300 cursor-pointer"
                >
                    <Image
                        src={brand.src}
                        alt={brand.alt}
                        fill
                        className="object-contain"
                    />
                </motion.div>
            ))}
        </div>
    );
}
