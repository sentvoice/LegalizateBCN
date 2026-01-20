"use client";

import { motion } from "framer-motion";

const team = [
  {
    name: "Luis Santos Calcaño",
    role: "Socio Director",
    image: "/images/LuisSantos.jpeg",
  },
  {
    name: "Mabel Feliz Sierra",
    role: "Socio Directora",
    image: "/images/MabelFeliz.jpeg",
  },
];

export default function TeamSection() {
  return (
    <section className="hidden md:block relative bg-white py-20 md:py-32 border-y-2 border-navy scroll-snap-align-start">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-navy mb-6">
            NUESTRO <span className="text-gold">EQUIPO</span>
          </h2>
          <p className="text-navy text-xl max-w-3xl mx-auto">
            Abogados especializados en derecho de extranjería e inmigración en Barcelona
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative overflow-hidden"
            >
              <div className="aspect-[3/4] bg-navy relative overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="font-display font-bold text-2xl mb-2">{member.name}</div>
                  <div className="text-gold text-sm tracking-wider">{member.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: "2.4K+", label: "Casos Resueltos" },
            { value: `${new Date().getFullYear() - 2011}+`, label: "Años Experiencia" },
            { value: "98%", label: "Tasa de Éxito" },
            { value: "24/7", label: "Atención Cliente" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-gold border-2 border-navy">
              <div className="font-display font-bold text-3xl text-navy mb-2">{stat.value}</div>
              <div className="text-navy text-sm font-bold">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
