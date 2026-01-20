"use client";

import { motion } from "framer-motion";

interface ServiceCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  price: string;
  timeline: string;
}

const services: ServiceCard[] = [
  {
    id: "nie-tie",
    title: "NIE / TIE",
    subtitle: "Documentación de Extranjería",
    description: "Tramitación de NIE (Número de Identidad de Extranjero) y TIE (Tarjeta de Identidad de Extranjero).",
    features: [
      "NIE inicial y renovaciones",
      "TIE para residentes",
      "Cita previa incluida",
      "Seguimiento personalizado",
    ],
    price: "Desde €800",
    timeline: "5-10 días",
  },
  {
    id: "residencia",
    title: "RESIDENCIA",
    subtitle: "Permisos de Residencia",
    description: "Tramitación de permisos de residencia temporal y permanente en España.",
    features: [
      "Residencia por trabajo",
      "Residencia por estudios",
      "Residencia familiar",
      "Arraigo social/laboral",
    ],
    price: "Desde €1,200",
    timeline: "1-2 meses",
  },
  {
    id: "nacionalidad",
    title: "NACIONALIDAD",
    subtitle: "Ciudadanía Española",
    description: "Asesoramiento y tramitación de solicitudes de nacionalidad española por residencia.",
    features: [
      "Evaluación de requisitos",
      "Preparación documentación",
      "Exámenes CCSE y DELE",
      "Seguimiento completo",
    ],
    price: "Desde €2,000",
    timeline: "12-18 meses",
  },
  {
    id: "golden-visa",
    title: "GOLDEN VISA",
    subtitle: "Residencia por Inversión",
    description: "Programa de residencia para inversores con inversión inmobiliaria o empresarial en España.",
    features: [
      "Inversión desde €500,000",
      "Residencia para toda la familia",
      "Sin requisito de permanencia",
      "Renovación bianual",
    ],
    price: "Desde €3,500",
    timeline: "2-4 semanas",
  },
];

export default function StickyStackingCards() {
  return (
    <section className="relative bg-white py-20 md:py-32 scroll-snap-align-start">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-20"
        >
          <h2 className="font-display font-bold text-3xl md:text-6xl lg:text-7xl text-navy mb-4 md:mb-6">
            SERVICIOS
          </h2>
          <p className="text-navy text-base md:text-xl max-w-2xl mx-auto px-4">
            Soluciones legales diseñadas para ejecutivos, fundadores y profesionales internacionales.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border-2 border-navy p-6 md:p-8 hover:shadow-2xl transition-shadow flex flex-col"
            >
              {/* Card Header */}
              <div className="mb-6">
                <div className="text-xs font-bold tracking-wider mb-2 uppercase text-gold">
                  {service.subtitle}
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl text-navy mb-3">
                  {service.title}
                </h3>
                <p className="text-navy text-sm md:text-base leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex items-baseline gap-3">
                  <div className="font-display font-bold text-xl md:text-2xl text-gold">
                    {service.price}
                  </div>
                  <div className="text-xs text-navy/60 font-semibold">
                    {service.timeline}
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 gap-2 mb-6 flex-grow">
                {service.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 p-3 bg-gold/10 border border-navy/20"
                  >
                    <div className="w-1.5 h-1.5 bg-gold mt-1.5 flex-shrink-0" />
                    <span className="text-navy text-xs md:text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a
                href="#contacto"
                className="block px-6 py-3 bg-gold text-navy font-display font-bold text-sm border-2 border-navy hover:bg-navy hover:text-gold transition-all text-center"
              >
                SOLICITAR
              </a>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {[
            { value: "2.4K+", label: "Casos Resueltos" },
            { value: `${new Date().getFullYear() - 2011}+`, label: "Años Experiencia" },
            { value: "98%", label: "Tasa de Éxito" },
            { value: "24/7", label: "Atención Cliente" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 md:p-6 bg-gold border-2 border-navy">
              <div className="font-display font-bold text-2xl md:text-3xl text-navy mb-1 md:mb-2">{stat.value}</div>
              <div className="text-navy text-xs md:text-sm font-bold">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
