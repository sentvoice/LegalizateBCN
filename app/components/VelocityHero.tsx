"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const floatingTerms = [
  { text: "VISA", x: "10%", y: "20%", delay: 0 },
  { text: "NIE", x: "80%", y: "15%", delay: 0.2 },
  { text: "RESIDENCIA", x: "15%", y: "70%", delay: 0.4 },
  { text: "WORK PERMIT", x: "75%", y: "65%", delay: 0.1 },
  { text: "GOLDEN VISA", x: "50%", y: "40%", delay: 0.3 },
  { text: "NOMADA DIGITAL", x: "25%", y: "45%", delay: 0.5 },
];

export default function VelocityHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-white scroll-snap-align-start pt-20 md:pt-24 pb-8 md:pb-0"
    >
      {/* 3D Floating Legal Terms Background */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {floatingTerms.map((term, index) => (
          <motion.div
            key={index}
            className="absolute text-navy opacity-[0.02] font-display font-bold select-none"
            style={{
              left: term.x,
              top: term.y,
              fontSize: "clamp(2rem, 8vw, 6rem)",
              x: useTransform(scrollYProgress, [0, 1], [0, (index % 2 === 0 ? -100 : 100)]),
              y: useTransform(scrollYProgress, [0, 1], [0, (index % 3 === 0 ? -150 : 150)]),
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.02, scale: 1 }}
            transition={{
              delay: term.delay,
              duration: 1.2,
              ease: "easeOut",
            }}
          >
            {term.text}
          </motion.div>
        ))}
      </div>

      {/* Main Hero Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 md:mb-8"
        >
          <span className="inline-block px-4 md:px-6 py-2 md:py-3 bg-gold border-2 border-navy text-navy text-xs font-bold tracking-widest uppercase">
            LEGALIZATE ABOGADOS
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display font-bold text-navy mb-8 md:mb-10 leading-[0.9] px-4"
          style={{ fontSize: "clamp(2.5rem, 12vw, 8rem)" }}
        >
          SOLUCIONES
          <br />
          <span className="text-gold">LEGALES</span>
          <br />
          EN BARCELONA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-navy text-base md:text-xl lg:text-2xl max-w-3xl mx-auto mb-6 md:mb-12 px-4 leading-normal"
        >
          Servicios legales rediseñados para la era digital.
          <br className="hidden md:block" />
          Inicialización en 14 días. Seguimiento en tiempo real.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-6 md:mb-16 px-4"
        >
          <a
            href="#contacto"
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-gold text-navy font-display font-bold text-sm md:text-lg border-2 border-navy hover:bg-navy hover:text-gold transition-all text-center"
          >
            INICIAR PROCESO
          </a>
          
          <a
            href="/servicios"
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 border-2 border-navy text-navy font-display font-bold text-sm md:text-lg hover:bg-gold hover:border-gold transition-all text-center"
          >
            VER SERVICIOS
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto px-4"
        >
          {[
            { value: "14 días", label: "TIEMPO PROMEDIO" },
            { value: "2.4K+", label: "CLIENTES" },
            { value: "98%", label: "TASA DE ÉXITO" },
          ].map((stat, index) => (
            <div key={index} className={`text-center ${index === 2 ? 'hidden md:block' : ''}`}>
              <div className="font-display font-bold text-3xl md:text-5xl text-gold mb-1 md:mb-2">
                {stat.value}
              </div>
              <div className="text-navy font-bold text-xs tracking-wider uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-navy rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-gold rounded-full mt-2"
          />
        </div>
      </motion.div>
    </div>
  );
}
