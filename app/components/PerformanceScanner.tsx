"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function PerformanceScanner() {
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [formData, setFormData] = useState({
    nationality: "",
    currentStatus: "",
    purpose: "",
    timeline: "",
  });

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    setScanning(true);
    
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
    }, 2500);
  };

  return (
    <section className="relative bg-white py-32 scroll-snap-align-start">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-4 py-2 bg-gold border border-gold rounded-full text-navy text-sm font-bold tracking-wider mb-6">
            AUDITORÍA LEGAL INSTANTÁNEA
          </div>
          <h2 className="font-display font-bold text-5xl md:text-7xl text-navy mb-6">
            ESCANEA TU
            <br />
            <span className="text-gold">STATUS LEGAL</span>
          </h2>
          <p className="text-navy/60 text-xl max-w-2xl mx-auto">
            Obtén un análisis personalizado de tu situación legal en Barcelona. IA-powered, resultados en 30 segundos.
          </p>
        </motion.div>

        {!scanned ? (
          <motion.form
            onSubmit={handleScan}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white border-2 border-navy p-8 md:p-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Nationality */}
              <div>
                <label className="block text-white font-semibold mb-3 text-sm tracking-wider">
                  NACIONALIDAD
                </label>
                <select
                  required
                  value={formData.nationality}
                  onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                  className="w-full bg-obsidian border border-white/20 text-white p-4 focus:border-tech-blue focus:outline-none transition-colors"
                >
                  <option value="">Seleccionar</option>
                  <option value="eu">Unión Europea</option>
                  <option value="us">Estados Unidos</option>
                  <option value="uk">Reino Unido</option>
                  <option value="latam">América Latina</option>
                  <option value="asia">Asia</option>
                  <option value="other">Otro</option>
                </select>
              </div>

              {/* Current Status */}
              <div>
                <label className="block text-navy font-semibold mb-3 text-sm tracking-wider">
                  STATUS ACTUAL
                </label>
                <select
                  required
                  value={formData.currentStatus}
                  onChange={(e) => setFormData({ ...formData, currentStatus: e.target.value })}
                  className="w-full bg-white border-2 border-navy text-navy p-4 focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="">Seleccionar</option>
                  <option value="tourist">Turista</option>
                  <option value="student">Estudiante</option>
                  <option value="work">Permiso de trabajo</option>
                  <option value="resident">Residente</option>
                  <option value="none">Sin status</option>
                </select>
              </div>

              {/* Purpose */}
              <div>
                <label className="block text-navy font-semibold mb-3 text-sm tracking-wider">
                  PROPÓSITO
                </label>
                <select
                  required
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full bg-white border-2 border-navy text-navy p-4 focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="">Seleccionar</option>
                  <option value="work">Trabajo remoto</option>
                  <option value="business">Negocio propio</option>
                  <option value="investment">Inversión</option>
                  <option value="family">Reagrupación familiar</option>
                  <option value="study">Estudios</option>
                </select>
              </div>

              {/* Timeline */}
              <div>
                <label className="block text-navy font-semibold mb-3 text-sm tracking-wider">
                  URGENCIA
                </label>
                <select
                  required
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full bg-white border-2 border-navy text-navy p-4 focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="">Seleccionar</option>
                  <option value="immediate">Inmediato (2 semanas)</option>
                  <option value="month">1 mes</option>
                  <option value="quarter">3 meses</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={scanning}
              className="w-full bg-gold text-white font-display font-bold text-xl py-5 hover:bg-gold-light transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {scanning ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  ANALIZANDO TU CASO...
                </>
              ) : (
                "INICIAR ESCANEO LEGAL"
              )}
            </button>

            <p className="text-navy/40 text-xs text-center mt-4">
              🔒 Tus datos están protegidos. No compartimos información personal.
            </p>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gold border-2 border-navy p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">✓</span>
              </div>
              <h3 className="font-display font-bold text-3xl text-navy mb-2">
                ANÁLISIS COMPLETADO
              </h3>
              <p className="text-navy/70">
                Basado en tu perfil, hemos identificado la mejor ruta legal
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="bg-white border-2 border-navy p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-navy/60 text-sm">RECOMENDACIÓN</span>
                  <span className="text-gold text-sm font-bold">MATCH 95%</span>
                </div>
                <div className="font-display font-bold text-2xl text-navy mb-2">
                  VISA NÓMADA DIGITAL
                </div>
                <p className="text-navy/70 text-sm">
                  Tu perfil es ideal para esta visa. Proceso estimado: 12-14 días.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-navy/50 border border-white/10 p-4 text-center">
                  <div className="text-gold font-display font-bold text-2xl mb-1">€2,200</div>
                  <div className="text-navy/60 text-xs">Coste total</div>
                </div>
                <div className="bg-navy/50 border border-white/10 p-4 text-center">
                  <div className="text-gold font-display font-bold text-2xl mb-1">14d</div>
                  <div className="text-white/60 text-xs">Timeline</div>
                </div>
                <div className="bg-navy/50 border border-white/10 p-4 text-center">
                  <div className="text-gold font-display font-bold text-2xl mb-1">98%</div>
                  <div className="text-white/60 text-xs">Éxito</div>
                </div>
              </div>
            </div>

            <button className="w-full bg-gold text-white font-display font-bold text-xl py-5 hover:bg-gold-dark transition-colors duration-200">
              AGENDAR CONSULTA GRATUITA
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
