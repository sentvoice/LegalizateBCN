"use client";

import { motion } from "framer-motion";
import Logo from "./Logo";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b-2 border-navy"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Logo />
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-navy/80 hover:text-gold transition-colors text-sm font-medium">
              Inicio
            </a>
            <a href="/servicios" className="text-navy/80 hover:text-gold transition-colors text-sm font-medium">
              Servicios
            </a>
            <a href="#nosotros" className="text-navy/80 hover:text-gold transition-colors text-sm font-medium">
              Nosotros
            </a>
            <a href="#proceso" className="text-navy/80 hover:text-gold transition-colors text-sm font-medium">
              Proceso
            </a>
            <a href="#contacto" className="px-6 py-2 bg-gold text-white font-semibold text-sm hover:bg-gold-light transition-colors">
              Contactar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-navy p-2"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy z-40 md:hidden flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white p-2"
            >
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="space-y-8 text-center">
              <a 
                href="/" 
                onClick={() => setIsOpen(false)}
                className="block text-white hover:text-gold transition-colors text-2xl font-display font-bold"
              >
                Inicio
              </a>
              <a 
                href="/servicios" 
                onClick={() => setIsOpen(false)}
                className="block text-white hover:text-gold transition-colors text-2xl font-display font-bold"
              >
                Servicios
              </a>
              <a 
                href="#nosotros" 
                onClick={() => setIsOpen(false)}
                className="block text-white hover:text-gold transition-colors text-2xl font-display font-bold"
              >
                Nosotros
              </a>
              <a 
                href="#proceso" 
                onClick={() => setIsOpen(false)}
                className="block text-white hover:text-gold transition-colors text-2xl font-display font-bold"
              >
                Proceso
              </a>
              <a 
                href="#contacto" 
                onClick={() => setIsOpen(false)}
                className="block px-8 py-4 bg-gold text-navy font-display font-bold text-xl hover:bg-white transition-colors mt-8"
              >
                Contactar
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
