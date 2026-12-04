"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { useContentDoc } from "@/lib/useContentDoc";

const DEFAULTS = {
    paragraph1: "L'Apostolo Nausica Della Valle opera sotto la copertura spirituale di Cristo e dell'autorità apostolica della chiesa JCFAN di Mettmann, Germania.",
    paragraph2: "Questa copertura garantisce responsabilità, allineamento dottrinale e protezione spirituale nel ministero, assicurando che tutto ciò che viene fatto sia conforme alla volontà di Dio e alla sana dottrina biblica.",
};

export default function Copertura() {
    const content = useContentDoc("copertura", DEFAULTS);

    return (
        <section className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-6 md:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6 md:space-y-8"
                >
                    <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-navy/5 text-navy mb-2 md:mb-6">
                        <ShieldCheck className="w-7 h-7 md:w-8 md:h-8" />
                    </div>

                    <h2 className="text-3xl md:text-5xl font-black text-navy tracking-tighter uppercase">
                        Copertura <span className="text-secondary">Spirituale</span>
                    </h2>

                    <div className="space-y-4 md:space-y-6 text-base md:text-lg text-slate-600 leading-relaxed">
                        <p>{content.paragraph1}</p>

                        <div className="py-4 border-y border-slate-200">
                            <h3 className="text-lg md:text-xl font-bold text-navy mb-1 md:mb-2">JCFAN - Jesus Christus für alle Nationen</h3>
                            <p className="text-xs md:text-sm text-slate-500 uppercase tracking-widest font-bold">(Gesù Cristo per tutte le nazioni)</p>
                            <div className="mt-4">
                                <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest font-bold mb-1">Fondatori:</p>
                                <p className="text-base md:text-lg font-bold text-navy">Apostolo Giovanni e pastora Lia Collura</p>
                                <p className="text-sm md:text-base text-slate-500">Chiesa JCFAN - Mettmann, Germania</p>
                            </div>
                        </div>

                        <p className="text-sm md:text-base max-w-2xl mx-auto">{content.paragraph2}</p>
                    </div>

                    <div className="pt-8">
                        <a
                            href="https://jcfan.de/it/startseite-it/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-navy text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-navy/20 hover:bg-navy/90 hover:scale-105 transition-all"
                        >
                            Visita il Sito JCFAN
                            <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
