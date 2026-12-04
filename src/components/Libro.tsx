"use client";

import Image from "next/image";
import { Book, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { useContentDoc } from "@/lib/useContentDoc";

const DEFAULTS = {
    coverUrl: "/images/libro-cover.webp",
    subtitle: '"La verità mi ha resa libera" - Scopri la potente testimonianza di Nausica della Valle e come la luce di Dio può trasformare ogni oscurità in una nuova vita di libertà.',
};

export default function Libro() {
    const content = useContentDoc("libro", DEFAULTS);

    return (
        <section className="py-16 md:py-24 bg-navy relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative group aspect-square max-w-[240px] sm:max-w-md mx-auto lg:mx-0"
                >
                    <div className="absolute inset-0 bg-secondary/20 rounded-[24px] md:rounded-[40px] rotate-6 scale-95" />
                    <div className="relative bg-white p-2.5 md:p-4 rounded-[24px] md:rounded-[40px] shadow-2xl transition-transform duration-500 group-hover:rotate-[-2deg]">
                        <Image
                            src={content.coverUrl}
                            alt="Libro: Nausica - La verità mi ha resa libera"
                            width={500}
                            height={700}
                            className="rounded-[16px] md:rounded-[30px] object-cover"
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-white space-y-6 md:space-y-8"
                >
                    <div className="space-y-3 md:space-y-4 text-center lg:text-left">
                        <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-secondary font-bold uppercase tracking-widest text-xs md:text-sm">
                            <span className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                                <Book className="w-4 h-4 md:w-5 md:h-5" />
                            </span>
                            L'ultimo Libro
                        </div>
                        <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-tight">
                            <span className="text-secondary">Nausica</span>{" "}
                            <span className="text-white">La verità mi ha resa libera</span>
                        </h2>
                        <p className="text-base md:text-xl text-white/70 leading-relaxed font-light">
                            {content.subtitle}
                        </p>
                    </div>

                    <ul className="space-y-3 md:space-y-4 text-white/60 font-medium text-sm md:text-base">
                        {[
                            "Principi biblici per la liberazione",
                            "Testimonianze di trasformazione",
                            "Guarda la verità che libera",
                        ].map((text, i) => (
                            <motion.li
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="flex items-center gap-3"
                            >
                                <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                                {text}
                            </motion.li>
                        ))}
                    </ul>

                    <div className="flex justify-center lg:justify-start">
                        <a
                            href="https://www.amazon.com/Nausica-verit%C3%A0-resa-libera-Italian-ebook/dp/B087THW2D4"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block"
                        >
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-secondary text-navy px-8 md:px-10 py-3.5 md:py-4 rounded-xl md:rounded-2xl font-black flex items-center gap-3 shadow-xl shadow-secondary/20 hover:bg-white transition-colors text-sm md:text-base"
                            >
                                Acquista su Amazon!
                                <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
                            </motion.button>
                        </a>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 1.2 }}
                whileInView={{ opacity: 0.05, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/4 text-[20vw] md:text-[25vw] font-black text-white select-none -z-0 hidden sm:block"
            >
                VERITÀ
            </motion.div>
        </section>
    );
}
