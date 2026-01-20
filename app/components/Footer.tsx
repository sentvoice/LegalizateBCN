"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative bg-white border-t-2 border-navy py-16 pb-24 scroll-snap-align-start">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-display font-bold text-3xl text-navy mb-4">
              LEGALIZATE<span className="text-gold"> ABOGADOS</span>
            </h3>
            <p className="text-navy mb-6 max-w-md">
              Servicios legales profesionales en Barcelona especializado en extranjería e inmigración.
            </p>
            <div className="flex gap-4">
              {["LinkedIn", "Twitter", "Instagram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 border-2 border-navy flex items-center justify-center hover:bg-gold hover:border-gold transition-colors text-navy text-sm"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-navy mb-4">SERVICIOS</h4>
            <ul className="space-y-2">
              {["NIE / TIE", "Residencia", "Nacionalidad", "Golden Visa", "Nómada Digital"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-navy hover:text-gold transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-navy mb-4">CONTACTO</h4>
            <ul className="space-y-2 text-navy text-sm">
              <li>Carrer de Sants, 28, Barcelona</li>
              <li>legal@legalizatebcn.com</li>
              <li>+34 622 092 269</li>
              <li className="pt-4">
                <span className="text-gold">⚡ Respuesta en 2h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-navy pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-navy text-sm">
            © 2026 Legalizate BCN. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-navy text-sm">
            <a href="#" className="hover:text-gold transition-colors">Privacidad</a>
            <a href="#" className="hover:text-gold transition-colors">Términos</a>
            <a href="#" className="hover:text-gold transition-colors">Cookies</a>
          </div>
        </div>

        {/* Vezzu Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-navy text-xs">
            Powered by <span className="text-gold">Vezzu Protocol</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
