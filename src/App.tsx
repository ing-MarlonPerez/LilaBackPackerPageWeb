import React, { useState, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles, MapPin, Compass, Share2, Search, Filter, PlusCircle,
  MessageSquare, X, Flame, Layers, ArrowRight, CheckCircle,
  TrendingDown, Music, Instagram, Linkedin, Clock, Briefcase,
  AlertCircle, ShoppingBag, Trash2, Star, Mountain, Users, Wallet
} from 'lucide-react';

import { Route, Testimonial, Difficulty, SortOption } from './types';
import { INITIAL_ROUTES, INITIAL_TESTIMONIALS, OUTDOOR_EQUIPMENT_ITEMS } from './data';

import RouteDetailModal from './components/RouteDetailModal';
import AddRouteModal from './components/AddRouteModal';
import JoinCommunityModal from './components/JoinCommunityModal';
import AddReviewModal from './components/AddReviewModal';

export default function App() {
  const [routes, setRoutes] = useState<Route[]>(INITIAL_ROUTES);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [rentedItems, setRentedItems] = useState<string[]>([]);
  const [rentalDays, setRentalDays] = useState<number>(5);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('Todas');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isAddRouteOpen, setIsAddRouteOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [showSecretTracks, setShowSecretTracks] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const routesSectionRef = useRef<HTMLDivElement>(null);
  const statsSectionRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  }, []);

  const handleAddRoute = useCallback((newRoute: Route) => {
    setRoutes((prev) => [newRoute, ...prev]);
    showToast(`✅ Tu ruta low-cost "${newRoute.title}" ha sido compartida con éxito!`);
  }, [showToast]);

  const handleAddReview = useCallback((newReview: Testimonial) => {
    setTestimonials((prev) => [newReview, ...prev]);
    showToast('🌟 ¡Gracias por compartir tu testimonio con el club!');
  }, [showToast]);

  const toggleEquipmentItem = useCallback((id: string, name: string) => {
    setRentedItems((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast(`Removido: ${name}`);
        return prev.filter((item) => item !== id);
      }
      showToast(`Añadido al Presupuesto: ${name}`);
      return [...prev, id];
    });
  }, [showToast]);

  const scrollToSection = useCallback((ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleNewsletterSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setShowSecretTracks(true);
    showToast('📬 ¡Suscrito! Aquí tienes acceso a nuestras rutas secretas.');
  }, [newsletterEmail, showToast]);

  const filteredRoutes = useMemo(() => {
    return routes
      .filter((r) => {
        const q = searchQuery.toLowerCase();
        const matchesSearch = r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q);
        const matchesDifficulty = selectedDifficulty === 'Todas' || r.difficulty === selectedDifficulty;
        return matchesSearch && matchesDifficulty;
      })
      .sort((a, b) => {
        if (sortBy === 'priceAsc') return a.price - b.price;
        if (sortBy === 'durationDesc') {
          const aDays = parseInt(a.duration.replace(/[^0-9]/g, ''), 10) || 0;
          const bDays = parseInt(b.duration.replace(/[^0-9]/g, ''), 10) || 0;
          return bDays - aDays;
        }
        return 0;
      });
  }, [routes, searchQuery, selectedDifficulty, sortBy]);

  const totalRentalCost = useMemo(() => {
    return rentedItems.reduce((acc, currentId) => {
      const item = OUTDOOR_EQUIPMENT_ITEMS.find((it) => it.id === currentId);
      return acc + (item ? item.pricePerDay : 0);
    }, 0) * rentalDays;
  }, [rentedItems, rentalDays]);

  return (
    <div className="bg-background text-on-surface font-sans selection:bg-secondary-fixed selection:text-on-secondary-fixed min-h-screen flex flex-col antialiased">

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -60, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -60, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            id="toast-notification"
            role="status"
            aria-live="polite"
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-primary-container text-on-primary-container px-6 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 border border-on-primary-container/20 max-w-md w-11/12 justify-between backdrop-blur-md"
          >
            <span className="text-sm font-medium">{toastMessage}</span>
            <button
              onClick={() => setToastMessage(null)}
              className="text-on-primary-container/60 hover:text-on-primary-container transition-colors shrink-0 p-1"
              aria-label="Cerrar notificación"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Header / Navbar ─── */}
      <header className="fixed top-0 w-full z-40 bg-surface-container-lowest/85 backdrop-blur-xl border-b border-surface-container/80" id="site-header-nav">
        <nav className="flex justify-between items-center h-20 px-6 max-w-7xl mx-auto w-full">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-headline text-xl md:text-2xl font-bold text-secondary tracking-tight select-none cursor-pointer flex items-center gap-2"
            id="navbar-logo"
          >
            <Mountain className="w-7 h-7" />
            <span>Lila BackPacker</span>
          </motion.button>

          <div className="hidden md:flex items-center gap-8">
            {([
              { label: 'Rutas', ref: routesSectionRef },
              { label: 'Equipo', ref: statsSectionRef },
            ] as const).map(({ label, ref }) => (
              <button
                key={label}
                onClick={() => scrollToSection(ref)}
                className="font-medium text-sm text-on-surface-variant hover:text-secondary transition-colors relative group"
              >
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <button
              onClick={() => setIsReviewOpen(true)}
              className="font-medium text-sm text-on-surface-variant hover:text-secondary transition-colors relative group"
            >
              Comunidad
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
            </button>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsJoinOpen(true)}
            id="navbar-join-btn"
            className="bg-secondary text-on-secondary px-6 py-2.5 rounded-xl font-semibold text-sm btn-shadow transition-all cursor-pointer"
          >
            Únete
          </motion.button>
        </nav>
      </header>

      {/* ─── Main ─── */}
      <main className="flex-grow pt-20">

        {/* ─── Hero ─── */}
        <section className="relative h-[90vh] min-h-[600px] max-h-[900px] flex items-center overflow-hidden" id="hero-showcase">
          <div className="absolute inset-0 z-0 select-none">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary/40 to-primary/70 z-10" />
            <img
              className="w-full h-full object-cover scale-105 animate-slow-zoom"
              src="/img/hero-lila.jpeg"
              alt="Lila BackPacker - Paisaje andino de Ecuador"
              referrerPolicy="no-referrer"
              loading="eager"
            />
          </div>

          <div className="relative z-20 px-6 max-w-7xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="max-w-2xl text-left"
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="bg-secondary/90 text-on-secondary px-4 py-1.5 rounded-full font-semibold text-xs tracking-wider inline-block mb-5 shadow-lg"
              >
                EXPLORANDO AMÉRICA LATINA
              </motion.span>

              <h1 className="font-headline text-white leading-[1.08] mb-6 tracking-tight font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Andes y Patagonia<br />
                <span className="text-secondary-fixed-dim">a Costo Mochilero</span>
              </h1>

              <p className="text-white/90 text-base md:text-lg leading-relaxed mb-8 max-w-xl font-sans font-light">
                Tu bitácora y guía de senderismo andino low-cost por Ecuador, la Patagonia y Sudamérica. Descubre senderos épicos, fletes colectivos y equipamiento compartido de alta gama.
              </p>

              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(routesSectionRef)}
                  id="hero-explore-routes-btn"
                  className="bg-secondary text-on-secondary px-8 py-4 rounded-xl font-semibold text-sm btn-shadow transition-all cursor-pointer flex items-center gap-2"
                >
                  <Compass className="w-5 h-5" />
                  <span>Explorar Rutas</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsHowItWorksOpen(true)}
                  id="hero-how-it-works-btn"
                  className="border-2 border-white/70 text-white px-8 py-4 rounded-xl font-semibold text-sm hover:bg-white/10 transition-all backdrop-blur-sm flex items-center gap-2"
                >
                  <span>Cómo funciona</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
          >
            <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5">
              <div className="w-1.5 h-3 bg-white/60 rounded-full" />
            </div>
          </motion.div>
        </section>

        {/* ─── Cómo Funciona Modal ─── */}
        <AnimatePresence>
          {isHowItWorksOpen && (
            <div id="how-it-works-dialog" className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsHowItWorksOpen(false)}
                className="fixed inset-0 bg-primary/70 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="bg-surface rounded-2xl overflow-hidden max-w-lg w-full p-8 shadow-2xl relative border border-outline-variant z-10"
              >
                <button
                  onClick={() => setIsHowItWorksOpen(false)}
                  className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors p-1"
                  aria-label="Cerrar"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-secondary-fixed rounded-xl flex items-center justify-center">
                    <Mountain className="w-6 h-6 text-on-secondary-fixed" />
                  </div>
                  <h3 className="font-headline text-xl font-bold text-primary">El Secreto Low-Cost</h3>
                </div>

                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  Lila BackPacker es un ecosistema colaborativo para amantes del campismo y senderismo alpino libre. Abaratamos la aventura aplicando tres pilares:
                </p>

                <div className="space-y-4 mb-6 text-sm">
                  {[
                    { num: 1, color: 'bg-primary-fixed text-on-primary-fixed', title: 'Coches & Trayectos Compartidos', desc: 'Lanzamos grupos para compartir el gasto de combustible y autopista, reduciendo el transporte a menos de un tercio.' },
                    { num: 2, color: 'bg-secondary-fixed text-on-secondary-fixed', title: 'Mesa Común de Pesos y Equipos', desc: '¿Para qué comprar un hornillo o tienda individual? En el club nos organizamos para compartir equipamientos pesados en ruta.' },
                    { num: 3, color: 'bg-tertiary-fixed text-on-tertiary-fixed', title: 'Zonas de Acampada Libre Regulada', desc: 'Dormimos en vivac protegido o parcelas libres de refugios oficiales de montaña, evitando hoteles de alta tarifa turística.' },
                  ].map(({ num, color, title, desc }) => (
                    <div key={num} className="flex gap-3">
                      <div className={`w-8 h-8 rounded-full ${color} flex items-center justify-center font-bold shrink-0 text-sm`}>{num}</div>
                      <div>
                        <h4 className="font-semibold text-primary">{title}</h4>
                        <p className="text-on-surface-variant text-xs mt-0.5">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => { setIsHowItWorksOpen(false); scrollToSection(routesSectionRef); }}
                    className="flex-1 py-2.5 bg-primary text-on-primary text-sm rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Ver Rutas
                  </button>
                  <button
                    onClick={() => { setIsHowItWorksOpen(false); setIsJoinOpen(true); }}
                    className="flex-1 py-2.5 bg-secondary text-on-secondary text-sm rounded-lg font-semibold btn-shadow"
                  >
                    Unirme
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ─── Rutas Destacadas ─── */}
        <section ref={routesSectionRef} className="py-24 bg-surface-container-low scroll-mt-20" id="featured-routes-section">
          <div className="px-6 max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-xs font-semibold tracking-widest text-secondary uppercase block mb-2">Programa de Rutas</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary tracking-tight">Rutas Destacadas</h2>
                <p className="text-on-surface-variant text-sm mt-2">Nuestra comunidad de mochileros propone y valida estas alternativas económicas.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAddRouteOpen(true)}
                id="contribute-route-btn"
                className="bg-primary hover:bg-primary-container text-on-primary text-sm font-semibold px-5 py-3 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Proponer una ruta</span>
              </motion.button>
            </div>

            {/* Filters Bar */}
            <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between mb-8" id="filters-interactive-bar">
              <div className="relative w-full md:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
                <input
                  type="text"
                  placeholder="Buscar rutas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm pl-9 pr-4 py-2.5 bg-background border border-outline-variant/60 rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface transition-shadow"
                  id="search-routes-input"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                <span className="text-xs text-on-surface-variant hidden lg:inline mr-2">Dificultad:</span>
                {(['Todas', 'Fácil', 'Media', 'Difícil'] as const).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    id={`filter-difficulty-${diff.toLowerCase()}`}
                    className={`text-xs py-2 px-4 rounded-lg font-semibold transition-all ${
                      selectedDifficulty === diff
                        ? 'bg-secondary text-on-secondary shadow-sm'
                        : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto shrink-0 justify-end">
                <span className="text-xs text-on-surface-variant">Ordenar:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  id="sort-select"
                  className="text-xs py-2 px-3 bg-background border border-outline-variant/60 rounded-lg text-on-surface focus:ring-2 focus:ring-secondary focus:outline-none cursor-pointer"
                >
                  <option value="recommended">Recomendados</option>
                  <option value="priceAsc">Precio: Bajo a Alto</option>
                  <option value="durationDesc">Duración: Más larga</option>
                </select>
              </div>
            </div>

            {/* Routes Grid */}
            {filteredRoutes.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16 bg-surface p-8 rounded-xl border border-outline-variant max-w-md mx-auto"
                id="empty-routes-state"
              >
                <AlertCircle className="w-12 h-12 text-on-surface-variant/50 mx-auto mb-3" />
                <h3 className="font-headline text-lg font-bold text-primary">Sin rutas encontradas</h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Prueba a relajar los filtros de búsqueda o propón la primera ruta.
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedDifficulty('Todas'); setSortBy('recommended'); }}
                  className="mt-4 text-sm bg-secondary text-on-secondary py-2 px-5 rounded-lg font-semibold btn-shadow cursor-pointer"
                  id="clear-filters-btn"
                >
                  Limpiar filtros
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="routes-cards-grid">
                {filteredRoutes.map((route, idx) => (
                  <motion.div
                    key={route.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant card-glow hover-lift flex flex-col group"
                    id={`route-card-${route.id}`}
                  >
                    <div className="h-56 relative overflow-hidden bg-surface-container">
                      <img
                        src={route.image}
                        alt={route.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <span className={`absolute top-4 left-4 ${route.badgeColorClass} px-3 py-1 rounded-full font-semibold text-xs shadow-sm`}>
                        {route.badge}
                      </span>
                    </div>

                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-headline text-lg font-bold text-on-surface tracking-tight group-hover:text-secondary transition-colors">
                          {route.title}
                        </h3>
                        <div className="text-right shrink-0 ml-3">
                          {route.originalPrice && (
                            <span className="text-xs text-on-surface-variant line-through block leading-none">
                              ${route.originalPrice} USD
                            </span>
                          )}
                          <span className="font-bold text-primary text-xl leading-tight font-headline">
                            ${route.price} USD
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3 mb-4 flex-grow">
                        {route.description}
                      </p>

                      <div className="flex items-center gap-4 border-t border-outline-variant/50 pt-3 mb-4">
                        <div className="flex items-center gap-1 text-on-surface-variant text-xs">
                          <span className="material-symbols-outlined text-sm">signal_cellular_alt</span>
                          <span className="font-medium">{route.difficulty}</span>
                        </div>
                        <div className="flex items-center gap-1 text-on-surface-variant text-xs">
                          <span className="material-symbols-outlined text-sm">schedule</span>
                          <span className="font-medium">{route.duration}</span>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => { setSelectedRoute(route); setIsDetailOpen(true); }}
                        id={`view-route-${route.id}`}
                        className="w-full py-2.5 rounded-lg border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Ver más</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ─── ¿Por Qué Lila? ─── */}
        <section ref={statsSectionRef} className="py-24 scroll-mt-20 bg-surface" id="community-why-section">
          <div className="px-6 max-w-7xl mx-auto w-full">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="text-xs font-semibold tracking-widest text-secondary uppercase block mb-2">Método Colaborativo</span>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary tracking-tight">¿Por qué Lila BackPacker?</h2>
              <p className="text-on-surface-variant text-sm mt-3 leading-relaxed">
                No somos una agencia de viajes convencional. Somos un colectivo de amantes del aire libre que comparte recursos para eliminar costes inflados en América Latina.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {[
                { icon: Wallet, title: 'Precios Mochileros', desc: 'Eliminamos intermediarios, transportes de turismo excesivos y comisiones. El coste se reduce compartiendo recursos como gasolina y fletes locales.' },
                { icon: MapPin, title: 'Tracks Certificados', desc: 'Pistas GPX y zonas de acampada andinas recomendadas por expertos mochileros en Ecuador y la Patagonia. Sin folletos de agencias caras.' },
                { icon: Users, title: 'Alquiler Compartido', desc: '¿Para qué comprar equipo muy costoso para un solo viaje? Alquila equipo de alta gama directamente con otros mochileros del club.' },
              ].map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  whileHover={{ y: -6 }}
                  className="p-8 bg-surface-container-low rounded-xl border border-outline-variant/60 card-glow transition-all"
                  id={`why-us-${title.toLowerCase().replace(/\s/g, '-')}`}
                >
                  <div className="w-16 h-16 bg-secondary-fixed text-on-secondary-fixed rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-headline text-lg font-bold mb-3 text-primary">{title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Catálogo de Equipo ─── */}
        <section className="py-24 bg-surface-container-low border-t border-outline-variant/40" id="equipment-shop-ecommerce">
          <div className="px-6 max-w-7xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
              <div className="lg:w-2/3 w-full">
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-secondary/10 text-secondary text-[11px] font-bold tracking-wider px-3 py-1 rounded-full uppercase">
                      E-Commerce de Viajes
                    </span>
                    <span className="animate-pulse flex h-2.5 w-2.5 rounded-full bg-green-500" />
                  </div>
                  <h2 className="font-headline text-3xl font-bold text-primary tracking-tight">
                    Catálogo Lila Rent: Equipamiento de Montaña
                  </h2>
                  <p className="text-on-surface-variant text-sm mt-2 leading-relaxed">
                    Planifica tu mochila de expedición. Alquila equipamiento técnico ultra-resistente testeado para los vientos fríos del Chimborazo y la Patagonia.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {OUTDOOR_EQUIPMENT_ITEMS.map((item) => {
                    const isRented = rentedItems.includes(item.id);
                    return (
                      <motion.div
                        key={item.id}
                        whileHover={{ y: -4 }}
                        id={`equipment-card-${item.id}`}
                        className={`bg-surface rounded-xl overflow-hidden border transition-all flex flex-col ${
                          isRented ? 'border-secondary ring-2 ring-secondary/20 shadow-md' : 'border-outline-variant hover:shadow-md'
                        }`}
                      >
                        <div className="h-44 relative overflow-hidden bg-background">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                          <span className="absolute top-3 left-3 bg-surface/90 text-on-surface text-[10px] font-bold px-2.5 py-1 rounded-md uppercase border border-outline-variant/55 shadow-sm">
                            {item.category}
                          </span>
                          <span className="absolute bottom-3 right-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-lg">
                            ${item.pricePerDay} USD/día
                          </span>
                        </div>

                        <div className="p-5 flex flex-col flex-grow">
                          <h4 className="font-headline text-sm font-bold text-primary mb-1">{item.name}</h4>
                          <p className="text-xs text-on-surface-variant leading-relaxed flex-grow">{item.description}</p>
                          <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={() => toggleEquipmentItem(item.id, item.name)}
                            id={`toggle-equipment-${item.id}`}
                            className={`mt-4 w-full py-2.5 rounded-lg font-semibold text-xs transition-all text-center cursor-pointer flex items-center justify-center gap-1.5 ${
                              isRented
                                ? 'bg-error/10 text-error hover:bg-error/15 border border-error/20'
                                : 'bg-primary text-on-primary hover:bg-primary-container'
                            }`}
                          >
                            {isRented ? (
                              <><Trash2 className="w-3.5 h-3.5" /><span>Quitar del presupuesto</span></>
                            ) : (
                              <><ShoppingBag className="w-3.5 h-3.5" /><span>Añadir a mi aventura</span></>
                            )}
                          </motion.button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Budget Sidebar */}
              <div className="lg:w-1/3 w-full bg-surface p-6 rounded-xl border border-outline-variant shadow-lg sticky top-24" id="budget-calculator-sidebar">
                <div className="flex items-center gap-2 mb-4 border-b border-outline-variant/60 pb-3">
                  <ShoppingBag className="w-5 h-5 text-secondary" />
                  <h3 className="font-headline text-lg font-bold text-primary">Presupuestador de Equipo</h3>
                </div>

                {rentedItems.length === 0 ? (
                  <div className="text-center py-10" id="empty-budget-state">
                    <span className="material-symbols-outlined text-on-surface-variant/30 text-6xl mb-3 block">backpack</span>
                    <h4 className="font-bold text-sm text-primary">Tu mochila está vacía</h4>
                    <p className="text-xs text-on-surface-variant max-w-xs mx-auto mt-1">
                      Selecciona carpas, sacos o cocinillas a la izquierda para armar tu cotización low-cost en tiempo real.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {rentedItems.map((id) => {
                        const item = OUTDOOR_EQUIPMENT_ITEMS.find((it) => it.id === id);
                        if (!item) return null;
                        return (
                          <div key={id} className="flex justify-between items-center text-xs bg-background p-3 rounded-lg border border-outline-variant/40">
                            <div className="truncate pr-2">
                              <p className="font-bold text-primary truncate">{item.name}</p>
                              <p className="text-[10px] text-on-surface-variant">{item.category}</p>
                            </div>
                            <span className="font-semibold text-secondary shrink-0">${item.pricePerDay} USD/d</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="border-t border-outline-variant/60 pt-4">
                      <div className="flex justify-between text-xs font-semibold mb-2">
                        <span className="text-on-surface-variant">Duración del viaje:</span>
                        <span className="text-secondary font-bold font-headline">{rentalDays} días</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={15}
                        value={rentalDays}
                        onChange={(e) => setRentalDays(Number(e.target.value))}
                        id="rental-days-slider"
                        className="w-full accent-secondary cursor-pointer h-2 bg-outline-variant rounded-lg appearance-none"
                      />
                      <div className="flex justify-between text-[10px] text-on-surface-variant px-1 mt-1">
                        <span>1 día</span><span>7d (Patagonia)</span><span>15 días</span>
                      </div>
                    </div>

                    <div className="bg-surface-container border border-outline-variant/60 p-5 rounded-xl text-center space-y-1">
                      <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">Precio Estimado de Rental</p>
                      <p className="text-3xl font-headline font-bold text-secondary">${totalRentalCost} USD</p>
                      <p className="text-[10px] text-on-surface-variant/80 italic">
                        ¡Ahorraste un 70% comparado con la compra de marcas técnicas individuales!
                      </p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        showToast(`✅ ¡Reserva simulada con éxito! Nuestro equipo coordinará la entrega de tus ${rentedItems.length} items de camping.`);
                        setRentedItems([]);
                      }}
                      id="checkout-reserve-btn"
                      className="w-full py-3 bg-secondary text-on-secondary rounded-xl font-semibold text-sm btn-shadow transition-all cursor-pointer text-center"
                    >
                      Reservar Equipo (Simulación)
                    </motion.button>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-outline-variant/40 flex items-start gap-2 text-[10px] text-on-surface-variant/80 bg-background/50 p-3 rounded-lg">
                  <span className="material-symbols-outlined text-sm text-secondary">info</span>
                  <span>Los equipos se retiran en nuestros centros asociados en Quito, Latacunga, Riobamba (Ecuador) o Puerto Natales (Chile).</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Testimonios ─── */}
        <section className="py-24 bg-primary text-on-primary relative overflow-hidden" id="testimonials">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent pointer-events-none" />
          <div className="px-6 max-w-7xl mx-auto w-full relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
              <div>
                <span className="text-xs font-semibold tracking-widest text-secondary-fixed-dim uppercase block mb-2">Comunidad Mochilera</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-white tracking-tight">La Voz de los Mochileros</h2>
                <p className="text-on-primary-container text-sm mt-2">Nuestros miembros comparten cómo han vivido senderos célebres por el precio de una cena informal.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsReviewOpen(true)}
                id="give-testimonial-btn"
                className="bg-secondary text-on-secondary text-sm px-5 py-3 rounded-lg font-semibold btn-shadow cursor-pointer flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Dar mi testimonio</span>
              </motion.button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((test) => (
                <motion.div
                  key={test.id}
                  whileHover={{ y: -4 }}
                  id={`testimonial-${test.id}`}
                  className="bg-primary-container/80 backdrop-blur-sm p-8 rounded-xl border border-on-primary-container/20 flex flex-col justify-between transition-colors hover:border-on-primary-container/40"
                >
                  <div>
                    <span className="material-symbols-outlined text-secondary-fixed-dim text-5xl mb-4 select-none leading-none block">
                      format_quote
                    </span>
                    <p className="text-sm md:text-base italic leading-relaxed text-white/95 font-sans mb-6">
                      {test.quote}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-on-primary-container/15">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full border-2 border-secondary overflow-hidden shrink-0">
                        <img src={test.avatar} alt={test.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-white">{test.name}</p>
                        <p className="text-xs text-on-primary-container">{test.role}</p>
                      </div>
                    </div>
                    {test.rating && (
                      <div className="flex gap-0.5">
                        {Array.from({ length: test.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Newsletter & Rutas Secretas ─── */}
        <section className="py-24 bg-background" id="newsletter-secret-section">
          <div className="px-6 max-w-7xl mx-auto w-full">
            <div className="bg-tertiary text-on-tertiary rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-xl border border-outline-variant/50">
              <div className="absolute -bottom-24 -right-16 w-80 h-80 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -top-16 -left-16 w-64 h-64 bg-primary-fixed/10 rounded-full blur-3xl pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-6">
                  <span className="bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-lg mb-4 inline-block">
                    Acceso Informado
                  </span>
                  <h2 className="font-headline text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight mb-3">
                    Recibe rutas secretas
                  </h2>
                  <p className="text-on-tertiary-container text-sm leading-relaxed max-w-md">
                    Suscríbete para recibir guías y coordenadas exclusivas, notificaciones de plazas disponibles y consejos de supervivencia económica de senderistas.
                  </p>
                </div>

                <div className="lg:col-span-6 w-full">
                  {newsletterSubscribed ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10 text-center"
                    >
                      <CheckCircle className="w-10 h-10 text-secondary-fixed-dim mx-auto mb-2" />
                      <h4 className="font-headline text-lg font-bold text-white">¡Gracias por suscribirte!</h4>
                      <p className="text-xs text-on-tertiary-container mt-1">
                        Tu email ha sido registrado. Aquí abajo tienes las locaciones secretas de este mes.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        required
                        placeholder="Escribe tu correo de mochila"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        id="newsletter-email-input"
                        className="flex-grow text-sm p-4 bg-surface-container-high/95 text-on-surface border-none rounded-xl focus:ring-2 focus:ring-secondary focus:outline-none placeholder-on-surface-variant"
                      />
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        type="submit"
                        id="newsletter-submit-btn"
                        className="bg-secondary text-on-secondary px-8 py-4 rounded-xl font-semibold shrink-0 btn-shadow text-sm transition-all cursor-pointer"
                      >
                        Suscribirme
                      </motion.button>
                    </form>
                  )}
                  <p className="text-[10px] text-on-tertiary-container mt-2 opacity-60">
                    No enviamos spam. Jamás compartiremos tu información con terceros de turismo masivo. Prometido de mochilero.
                  </p>
                </div>
              </div>

              <AnimatePresence>
                {showSecretTracks && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="mt-8 pt-8 border-t border-white/10 overflow-hidden"
                    id="secret-tracks-revealed"
                  >
                    <div className="flex items-center gap-2 mb-5">
                      <Sparkles className="w-5 h-5 text-secondary-fixed-dim" />
                      <h4 className="font-headline text-lg font-bold text-white">Tracks Secretos Revelados (Verano)</h4>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      {[
                        { title: 'Volcán El Altar (Laguna Amarilla)', desc: 'Inclinación dentro del cráter colapsado de este coloso extinto. Costo: ~$12 USD diarios con cocina propia.' },
                        { title: 'Parque Nacional El Cajas', desc: 'Senda a través de lagunas misteriosas y bosques de papel. Acceso directo y buses locales por ~$2 USD.' },
                        { title: 'Valles de Cochamó (Patagonia)', desc: 'Picos gigantes de granito gris y lagos templados con camping libre autorizado en sectores regulados.' },
                      ].map(({ title, desc }) => (
                        <div key={title} className="bg-surface-container-high/20 p-5 rounded-lg border border-white/10 hover:border-white/20 transition-colors">
                          <h5 className="font-bold text-secondary-fixed-dim">{title}</h5>
                          <p className="text-on-tertiary-container text-[11px] mt-2 leading-relaxed">{desc}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="bg-primary pt-16 pb-8 text-on-primary border-t border-primary-container" id="site-footer">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div className="flex flex-col gap-3 max-w-xs">
              <span className="font-headline text-xl font-bold text-on-primary flex items-center gap-2">
                <Mountain className="w-6 h-6 text-secondary-fixed-dim" />
                Lila BackPacker
              </span>
              <p className="text-on-primary-container text-xs leading-relaxed">
                Prepara tu rucksack. El mundo te está esperando con los brazos abiertos, las cumbres en alto y los presupuestos por los suelos.
              </p>
              <div className="flex items-center gap-2 mt-4 text-[11px] text-on-primary-container/80 bg-primary-container/50 p-3 rounded-lg border border-on-primary-container/10">
                <AlertCircle className="w-4 h-4 text-secondary-fixed-dim shrink-0" />
                <span>Ecosistema voluntario, no comercial.</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full md:w-auto text-sm">
              {[
                { title: 'Explorar', links: [
                  { label: 'Rutas', action: () => scrollToSection(routesSectionRef) },
                  { label: 'Sugerir', action: () => setIsAddRouteOpen(true) },
                  { label: 'Destinos', href: '/destinos.html' },
                ]},
                { title: 'Compañía', links: [
                  { label: 'Sobre Nosotros', href: '/sobre-nosotros.html' },
                  { label: 'Términos', href: '/terminos.html' },
                  { label: 'Contacto', href: '/contacto.html' },
                ]},
                { title: 'Recursos', links: [
                  { label: 'Tracks GPX', href: '/tracks-gpx.html' },
                  { label: 'Blog Libre', href: '/blog.html' },
                  { label: 'Guías PDF', href: '/guias-pdf.html' },
                ]},
              ].map(({ title, links }) => (
                <div key={title} className="flex flex-col gap-2.5">
                  <h4 className="font-bold text-secondary-fixed-dim">{title}</h4>
                  {links.map(({ label, href, action }) => (
                    action ? (
                      <button key={label} onClick={action} className="text-on-primary/80 hover:text-white text-left transition-colors">{label}</button>
                    ) : (
                      <a key={label} href={href} className="text-on-primary/80 hover:text-white transition-colors">{label}</a>
                    )
                  ))}
                </div>
              ))}

              <div className="flex flex-col gap-2.5">
                <h4 className="font-bold text-secondary-fixed-dim">Social</h4>
                <div className="flex gap-3">
                  <a href="https://www.instagram.com/lilabackpacker?igsh=MW9xbXdwb2J6NnVzNg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center hover:bg-secondary transition-colors" title="Instagram @lilabackpacker" aria-label="Instagram">
                    <Instagram className="w-4 h-4 text-on-primary-container" />
                  </a>
                  <a href="https://www.tiktok.com/@lilabackpacker?_r=1&_t=ZS-97O0zh8DZUv" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center hover:bg-secondary transition-colors" title="TikTok @lilabackpacker" aria-label="TikTok">
                    <Music className="w-4 h-4 text-on-primary-container" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-on-primary-container/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-on-primary-container/70">
            <p>© 2026 Lila BackPacker. Prepárate para el sendero rústico.</p>
            <div className="flex gap-4">
              <span className="material-symbols-outlined opacity-50">forest</span>
              <span className="material-symbols-outlined opacity-50">landscape</span>
              <span className="material-symbols-outlined opacity-50">hiking</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ─── Modales ─── */}
      <RouteDetailModal route={selectedRoute} isOpen={isDetailOpen} onClose={() => { setIsDetailOpen(false); setSelectedRoute(null); }} />
      <AddRouteModal isOpen={isAddRouteOpen} onClose={() => setIsAddRouteOpen(false)} onAddRoute={handleAddRoute} />
      <JoinCommunityModal isOpen={isJoinOpen} onClose={() => setIsJoinOpen(false)} />
      <AddReviewModal isOpen={isReviewOpen} onClose={() => setIsReviewOpen(false)} onAddReview={handleAddReview} />
    </div>
  );
}
