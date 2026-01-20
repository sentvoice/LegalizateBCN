"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisonData = [
  {
    category: "VELOCIDAD DE PROCESO",
    standard: "60-90 días de espera",
    vezzu: "14 días inicialización",
    icon: "⚡",
  },
  {
    category: "SEGUIMIENTO",
    standard: "Llamadas y emails esporádicos",
    vezzu: "Dashboard en tiempo real",
    icon: "📊",
  },
  {
    category: "DOCUMENTACIÓN",
    standard: "Papel, faxes, presencial",
    vezzu: "100% digital, firma electrónica",
    icon: "📱",
  },
  {
    category: "SOPORTE",
    standard: "Horario de oficina 9-18h",
    vezzu: "Asistente AI 24/7 + abogado",
    icon: "🤝",
  },
  {
    category: "TRANSPARENCIA",
    standard: "Cotizaciones opacas",
    vezzu: "Precios fijos públicos",
    icon: "💎",
  },
  {
    category: "TECNOLOGÍA",
    standard: "Sistemas legacy obsoletos",
    vezzu: "Stack moderno, APIs abiertas",
    icon: "⚙️",
  },
];

export default function ComparisonTool() {
  return (
    <section className="hidden md:block relative bg-navy py-20 md:py-32 overflow-hidden scroll-snap-align-start">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-navy" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-white mb-4 md:mb-6">
            LA MEJOR
            <span className="text-gold"> OPCIÓN</span>
          </h2>
          <p className="text-white text-base md:text-xl max-w-3xl mx-auto px-4">
            La diferencia entre un despacho tradicional y Legalizate BCN
          </p>
        </motion.div>

        {/* Comparison Table */}
        <div className="max-w-6xl mx-auto">
          {/* Table Header */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="col-span-1"></div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-6 bg-white border-2 border-gold"
            >
              <div className="text-navy text-sm mb-2 font-bold">DESPACHO TRADICIONAL</div>
              <div className="font-display font-bold text-2xl text-navy">
                Abogado Estándar
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-6 bg-gradient-to-br from-lime/20 to-lime/5 border-2 border-lime relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-lime text-obsidian text-xs font-bold px-3 py-1">
                RECOMENDADO
              </div>
              <div className="text-lime text-sm mb-2">PROTOCOL VEZZU</div>
              <div className="font-display font-bold text-2xl text-white">
                Legalizate BCN
              </div>
            </motion.div>
          </div>

          {/* Comparison Rows */}
          <div className="space-y-4">
            {comparisonData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="grid grid-cols-3 gap-4 items-center"
              >
                {/* Category */}
                <div className="p-6 bg-white border-l-4 border-gold">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="font-display font-semibold text-navy text-sm md:text-base">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Standard */}
                <div className="p-6 bg-white border-2 border-gold">
                  <div className="flex items-start gap-3">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-navy/60 text-sm">{item.standard}</span>
                  </div>
                </div>

                {/* Vezzu Protocol */}
                <div className="p-6 bg-gold border-2 border-navy">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-navy text-sm font-medium">{item.vezzu}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center p-8 bg-gold border-2 border-navy">
              <div className="text-left">
                <div className="font-display font-bold text-2xl text-white mb-4">
                  ¿Listo para la velocidad legal?
                </div>
                <div className="text-navy/60">
                  Únete a 2,400+ profesionales que eligieron el futuro
                </div>
              </div>
              <button className="px-8 py-4 bg-gold text-white font-display font-bold text-lg hover:bg-gold-dark transition-colors duration-200 flex-shrink-0">
                COMENZAR AHORA
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
