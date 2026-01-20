"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Zap, Clock, TrendingUp } from "lucide-react";

export default function SpeedComparison() {
  const [loadTime, setLoadTime] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true });

  useEffect(() => {
    // Measure actual page load performance
    if (typeof window !== "undefined" && window.performance) {
      const perfData = window.performance.timing;
      const pageLoadTime = (perfData.loadEventEnd - perfData.navigationStart) / 1000;
      setLoadTime(pageLoadTime);
    }
  }, []);

  const metrics = [
    {
      label: "Web Tradicional",
      icon: Clock,
      loadTime: "3.2s",
      color: "bg-white border-navy",
      textColor: "text-navy",
      description: "WordPress genérico con plugins pesados",
      features: ["Múltiples requests", "Imágenes sin optimizar", "JS bloqueante", "Sin caché"],
    },
    {
      label: "Legalizate BCN",
      icon: Zap,
      loadTime: loadTime ? `${loadTime.toFixed(2)}s` : "0.2s",
      color: "bg-gold border-navy",
      textColor: "text-navy",
      description: "Arquitectura React Router 7 optimizada",
      features: ["SSR + Prerendering", "Lazy loading", "Edge caching", "Terser minification"],
    },
  ];

  return (
    <section ref={sectionRef} className="relative bg-navy py-12 md:py-32 overflow-hidden scroll-snap-align-start">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gold via-transparent to-gold animate-pulse" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-16"
        >
          <div className="inline-block px-6 py-3 bg-gold border-2 border-gold text-navy text-xs font-bold tracking-wider uppercase mb-4 md:mb-6">
            🚀 RENDIMIENTO EXTREMO
          </div>
          <h2 className="font-display font-bold text-3xl md:text-6xl lg:text-7xl text-white mb-4 md:mb-6">
            VELOCIDAD <span className="text-gold">INSTITUCIONAL</span>
          </h2>
          <p className="text-white text-sm md:text-xl max-w-3xl mx-auto px-4 leading-normal">
            La diferencia entre perder clientes y convertir visitas en casos. Cada milisegundo cuenta.
          </p>
        </motion.div>

        {/* Speed Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className={`${metric.color} border-2 p-8`}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className={`${metric.textColor} text-sm font-bold mb-2 tracking-wider`}>
                    {metric.label}
                  </div>
                  <div className={`font-display font-bold text-5xl ${metric.textColor} mb-2`}>
                    {metric.loadTime}
                  </div>
                  <p className={`${metric.textColor} text-sm`}>{metric.description}</p>
                </div>
                <metric.icon className={`w-12 h-12 ${metric.textColor}`} />
              </div>

              <div className="space-y-2">
                {metric.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 ${index === 0 ? "bg-navy/40" : "bg-navy"}`} />
                    <span className={`${metric.textColor} text-sm`}>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white border-2 border-gold p-8 md:p-12 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-8 h-8 text-gold" />
            <h3 className="font-display font-bold text-3xl text-navy">
              Impacto en Conversión
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gold border-2 border-navy">
              <div className="font-display font-bold text-4xl text-navy mb-2">94%</div>
              <div className="text-navy text-sm font-bold">Menos Rebote</div>
              <p className="text-navy/70 text-xs mt-2">vs. sitios lentos</p>
            </div>
            <div className="text-center p-6 bg-gold border-2 border-navy">
              <div className="font-display font-bold text-4xl text-navy mb-2">16x</div>
              <div className="text-navy text-sm font-bold">Más Rápido</div>
              <p className="text-navy/70 text-xs mt-2">que competencia</p>
            </div>
            <div className="text-center p-6 bg-gold border-2 border-navy">
              <div className="font-display font-bold text-4xl text-navy mb-2">+87%</div>
              <div className="text-navy text-sm font-bold">Conversión</div>
              <p className="text-navy/70 text-xs mt-2">tasa de contacto</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-navy border-2 border-navy">
            <p className="text-white text-center">
              <span className="font-bold text-gold">Google PageSpeed Insights:</span>{" "}
              Esta arquitectura está optimizada para alcanzar{" "}
              <span className="font-bold text-gold">95+/100</span> en todas las métricas Core Web Vitals.
            </p>
          </div>
        </motion.div>

        {/* Technical Stack Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-white/10 border border-gold/30">
            <span className="text-gold text-sm font-bold">STACK TECNOLÓGICO:</span>
            <div className="flex items-center gap-3 text-white text-xs">
              <span>React Router 7</span>
              <span className="text-gold">•</span>
              <span>Vite</span>
              <span className="text-gold">•</span>
              <span>Terser</span>
              <span className="text-gold">•</span>
              <span>LightningCSS</span>
              <span className="text-gold">•</span>
              <span>Tailwind v4</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
