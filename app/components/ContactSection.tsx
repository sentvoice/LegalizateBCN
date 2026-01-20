"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contacto" className="relative bg-white py-12 md:py-32 scroll-snap-align-start">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl lg:text-6xl text-navy mb-4 md:mb-6">
              CONTACTA
              <br />
              <span className="text-gold">AHORA</span>
            </h2>
            <p className="text-navy text-sm md:text-lg mb-6 md:mb-10 leading-normal">
              Primera consulta gratuita. Respuesta garantizada en menos de 24 horas.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold border-2 border-navy flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-navy" />
                </div>
                <div>
                  <div className="text-navy text-sm mb-1 font-bold">TELÉFONO</div>
                  <a href="tel:+34622092269" className="text-navy text-lg hover:text-gold transition-colors">
                    +34 622 092 269
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold border-2 border-navy flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-navy" />
                </div>
                <div>
                  <div className="text-navy text-sm mb-1 font-bold">EMAIL</div>
                  <a href="mailto:legal@legalizatebcn.com" className="text-navy text-lg hover:text-gold transition-colors">
                    legal@legalizatebcn.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold border-2 border-navy flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-navy" />
                </div>
                <div>
                  <div className="text-navy text-sm mb-1 font-bold">OFICINA</div>
                  <div className="text-navy text-lg">
                    Carrer de Sants, 28, 08014 Barcelona<br />
                    C/ Progrés, 2-4, 08904 L'Hospitalet de Llobregat
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold border-2 border-navy flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-navy" />
                </div>
                <div>
                  <div className="text-navy text-sm mb-1 font-bold">HORARIO</div>
                  <div className="text-navy text-lg">
                    Lun - Vie: 9:00 - 18:00
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-navy p-8"
          >
            <h3 className="font-display font-bold text-2xl text-navy mb-6">
              Solicitar Consulta
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-navy font-bold text-sm mb-2">NOMBRE</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white border-2 border-navy text-navy p-3 focus:border-gold focus:outline-none transition-colors"
                  placeholder="Tu nombre completo"
                />
              </div>

              <div>
                <label className="block text-navy font-bold text-sm mb-2">EMAIL</label>
                <input
                  type="email"
                  required
                  className="w-full bg-white border-2 border-navy text-navy p-3 focus:border-gold focus:outline-none transition-colors"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label className="block text-navy font-bold text-sm mb-2">TELÉFONO</label>
                <input
                  type="tel"
                  className="w-full bg-white border-2 border-navy text-navy p-3 focus:border-gold focus:outline-none transition-colors"
                  placeholder="+34 XXX XXX XXX"
                />
              </div>

              <div>
                <label className="block text-navy font-bold text-sm mb-2">TIPO DE SERVICIO</label>
                <select className="w-full bg-white border-2 border-navy text-navy p-3 focus:border-gold focus:outline-none transition-colors">
                  <option value="">Seleccionar</option>
                  <option value="nie">NIE / TIE</option>
                  <option value="residencia">Residencia</option>
                  <option value="nacionalidad">Nacionalidad</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div>
                <label className="block text-navy font-bold text-sm mb-2">MENSAJE</label>
                <textarea
                  rows={4}
                  className="w-full bg-white border-2 border-navy text-navy p-3 focus:border-gold focus:outline-none transition-colors"
                  placeholder="Cuéntanos tu caso..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-navy font-display font-bold text-lg py-4 hover:bg-navy hover:text-gold transition-colors border-2 border-navy"
              >
                ENVIAR CONSULTA
              </button>

              <p className="text-navy/40 text-xs text-center">
                🔒 Tus datos están protegidos y son confidenciales
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
