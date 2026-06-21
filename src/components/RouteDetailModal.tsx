import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Sparkles, Compass, AlertCircle, CheckCircle2, Award, Info } from 'lucide-react';
import { Route } from '../types';

interface RouteDetailModalProps {
  route: Route | null;
  isOpen: boolean;
  onClose: () => void;
}

type DetailTab = 'itinerary' | 'equipment' | 'tips';

const LODGING_OPTIONS = [
  { value: 0, label: 'Tienda / Refugio Base' },
  { value: 15, label: 'Cama en Litera (+$15 USD)' },
  { value: -10, label: 'Vivac Libre (-$10 USD)' },
] as const;

const TRANSIT_OPTIONS = [
  { value: 0, label: 'Colectivo Lila (Incluido)' },
  { value: 20, label: 'Bus Individual (+$20 USD)' },
  { value: -5, label: 'Camioneta Compartida (-$5 USD)' },
] as const;

const FOOD_OPTIONS = [
  { value: 0, label: 'Hornillo Grupal ($0)' },
  { value: 12, label: 'Menú Mochilero (+$12 USD/día)' },
  { value: -4, label: 'Autoabastecimiento (-$4 USD/día)' },
] as const;

export default function RouteDetailModal({ route, isOpen, onClose }: RouteDetailModalProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('itinerary');
  const [lodging, setLodging] = useState<number>(0);
  const [transit, setTransit] = useState<number>(0);
  const [food, setFood] = useState<number>(0);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!route) return null;

  const numDays = parseInt(route.duration.replace(/[^0-9]/g, ''), 10) || 3;
  const customizedPrice = route.price + lodging + transit + (food * numDays);

  const getLabel = (value: number, options: readonly { value: number; label: string }[]) =>
    options.find((o) => o.value === value)?.label ?? '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setInquiryName('');
    setInquiryEmail('');
    setLodging(0);
    setTransit(0);
    setFood(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            id="route-detail-container"
            className="relative bg-surface rounded-xl overflow-hidden max-w-4xl w-full shadow-2xl z-10 border border-outline-variant max-h-[90vh] flex flex-col"
          >
            <button
              onClick={onClose}
              id="close-route-modal-btn"
              className="absolute top-4 right-4 bg-surface-container-lowest/90 text-on-surface hover:text-secondary rounded-full p-2.5 shadow-md transition-colors z-20 focus:outline-none focus:ring-2 focus:ring-secondary"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Hero image */}
            <div className="relative h-64 md:h-80 shrink-0">
              <img src={route.image} alt={route.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/45 to-transparent flex flex-col justify-end p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${route.badgeColorClass}`}>{route.badge}</span>
                  <span className="bg-surface-container-highest/90 text-on-surface px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">signal_cellular_alt</span>
                    {route.difficulty}
                  </span>
                  <span className="bg-surface-container-highest/90 text-on-surface px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">schedule</span>
                    {route.duration}
                  </span>
                </div>
                <h2 className="font-headline text-3xl md:text-4xl text-white tracking-tight font-bold">{route.title}</h2>
              </div>
            </div>

            {/* Content */}
            <div className="flex-grow overflow-y-auto p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-7 flex flex-col gap-6" id="route-details-left-pane">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2">Descripción de la Ruta</h3>
                  <p className="text-on-surface-variant leading-relaxed">{route.description}</p>
                </div>

                {/* Tabs */}
                <div className="border-b border-outline-variant">
                  <div className="flex flex-wrap -mb-px gap-1">
                    {([
                      { key: 'itinerary' as const, label: 'Itinerario por Días' },
                      { key: 'equipment' as const, label: `Equipamiento (${route.equipmentNeeded.length})` },
                      { key: 'tips' as const, label: 'Guías de Ahorro' },
                    ]).map(({ key, label }) => (
                      <button
                        key={key}
                        onClick={() => setActiveTab(key)}
                        id={`tab-${key}`}
                        className={`pb-3 px-3 font-semibold text-sm border-b-2 transition-all ${
                          activeTab === key ? 'border-secondary text-secondary' : 'border-transparent text-on-surface-variant hover:text-secondary'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <div className="min-h-[220px]" id="tab-content-container">
                  {activeTab === 'itinerary' && (
                    <div className="flex flex-col gap-4">
                      {route.itinerary.map((it) => (
                        <div key={it.day} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <span className="w-9 h-9 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-headline text-sm font-bold shrink-0 shadow-sm">{it.day}</span>
                            <div className="w-0.5 bg-outline-variant/60 flex-grow my-1" />
                          </div>
                          <div>
                            <h4 className="font-headline text-base text-primary font-bold">{it.title}</h4>
                            <p className="text-sm text-on-surface-variant mt-1">{it.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'equipment' && (
                    <div>
                      <div className="bg-primary-fixed/30 text-on-primary-fixed-variant p-4 rounded-lg flex items-start gap-2 mb-4">
                        <AlertCircle className="w-5 h-5 shrink-0 text-primary" />
                        <span className="text-xs">Al compartir equipo pesado de acampada con otros mochileros del grupo Lila, podemos reducir drásticamente el peso de tu rucksack en un 30%.</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {route.equipmentNeeded.map((item, index) => (
                          <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-surface-container/60 border border-outline-variant/30 text-sm text-on-surface">
                            <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'tips' && (
                    <div className="flex flex-col gap-3">
                      {route.tips.map((tip, index) => (
                        <div key={index} className="flex gap-3 bg-tertiary-fixed/40 p-4 rounded-xl border border-tertiary-fixed-dim">
                          <span className="material-symbols-outlined text-tertiary-container mt-0.5 shrink-0">payments</span>
                          <div>
                            <p className="text-sm font-semibold text-on-tertiary-fixed-variant">Consejo de Ahorro #{index + 1}</p>
                            <p className="text-xs text-on-surface-variant mt-0.5">{tip}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right sidebar */}
              <div className="md:col-span-5 bg-surface-container-low p-5 rounded-xl border border-outline-variant flex flex-col justify-between" id="route-customizer-right-pane">
                <div>
                  <div className="mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant block">Calculadora Low-Cost</span>
                    <h4 className="font-headline text-lg font-bold text-primary">Personalizar Mochila</h4>
                  </div>

                  <div className="space-y-4 mb-6">
                    {([
                      { label: 'Pernocta & Alojamiento', state: lodging, setter: setLodging, opts: LODGING_OPTIONS },
                      { label: 'Logística de Transporte', state: transit, setter: setTransit, opts: TRANSIT_OPTIONS },
                      { label: 'Alimentación Diaria', state: food, setter: setFood, opts: FOOD_OPTIONS },
                    ]).map(({ label, state, setter, opts }) => (
                      <div key={label}>
                        <label className="text-xs font-semibold text-on-surface-variant block mb-1.5">{label}</label>
                        <div className="grid grid-cols-3 gap-1 bg-surface-container rounded-lg p-1">
                          {opts.map(({ value, label: optLabel }) => (
                            <button
                              key={value}
                              onClick={() => setter(value)}
                              id={`option-${label}-${value}`}
                              className={`text-[11px] py-1.5 px-1 rounded-md transition-all font-medium ${
                                state === value ? 'bg-secondary text-on-secondary shadow-sm' : 'text-on-surface hover:bg-surface-container-high'
                              }`}
                            >
                              {optLabel.split('(')[0].trim()}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Price Result */}
                  <div className="bg-surface p-5 rounded-xl border border-outline-variant mb-6 text-center shadow-sm" id="custom-price-display">
                    <span className="text-xs text-on-surface-variant uppercase block font-medium">Presupuesto Personalizado</span>
                    <div className="flex items-baseline justify-center gap-2 mt-1">
                      {route.originalPrice && customizedPrice < route.originalPrice && (
                        <span className="text-base text-on-surface-variant line-through">${route.originalPrice} USD</span>
                      )}
                      <span className="text-4xl font-bold text-primary font-headline tracking-tight">${customizedPrice} USD</span>
                    </div>
                    <div className="mt-2 pt-2 border-t border-outline-variant/60 text-[11px] text-on-surface-variant space-y-1">
                      <p>Ahorro: {route.price - customizedPrice > 0 ? `+$${route.price - customizedPrice} USD` : `-$${Math.abs(route.price - customizedPrice)} USD`} vs tarifa base</p>
                      <p className="opacity-75 italic text-[10px]">
                        {getLabel(lodging, LODGING_OPTIONS)} • {getLabel(transit, TRANSIT_OPTIONS)} • {getLabel(food, FOOD_OPTIONS)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Join Form */}
                <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-sm" id="route-inquiry-form">
                  {isSubmitted ? (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                      <CheckCircle2 className="w-10 h-10 text-primary mx-auto mb-2" />
                      <h5 className="font-headline text-sm font-bold text-primary">¡Solicitud Procesada!</h5>
                      <p className="text-xs text-on-surface-variant mt-1">Hemos enviado el itinerario y track GPX a {inquiryEmail}. ¡Buen camino!</p>
                      <button onClick={resetForm} className="text-xs text-secondary underline mt-3 hover:text-secondary-container">Modificar parámetros</button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3">
                      <span className="text-xs font-semibold text-primary block">¿Quieres unirte a esta ruta?</span>
                      <input type="text" required value={inquiryName} onChange={(e) => setInquiryName(e.target.value)} placeholder="Tu Nombre"
                        id="inquiry-name-input" className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                      <input type="email" required value={inquiryEmail} onChange={(e) => setInquiryEmail(e.target.value)} placeholder="tu@email.com"
                        id="inquiry-email-input" className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                      <button type="submit" disabled={submitting}
                        id="inquiry-submit-btn"
                        className="w-full py-3 bg-secondary text-on-secondary rounded-lg font-semibold text-sm btn-shadow hover:opacity-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50">
                        {submitting ? 'Enviando...' : 'Obtener Track GPX + Unirse gratis'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
