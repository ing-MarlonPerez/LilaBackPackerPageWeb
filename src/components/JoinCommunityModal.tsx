import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Backpack, BadgeCheck, Heart } from 'lucide-react';

interface JoinCommunityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
] as const;

export default function JoinCommunityModal({ isOpen, onClose }: JoinCommunityModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('Listo para recorrer senderos y compartir mi hornillo.');
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [hasTent, setHasTent] = useState(false);
  const [hasStove, setHasStove] = useState(false);
  const [hasWaterFilter, setHasWaterFilter] = useState(false);
  const [hasFirstAid, setHasFirstAid] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const [memberId, setMemberId] = useState('');

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    const randomId = Math.floor(10000 + Math.random() * 90000);
    setMemberId(`LILA-${randomId}`);
    setIsJoined(true);
  };

  const getSharedGearCount = (): number => {
    let count = 0;
    if (hasTent) count++;
    if (hasStove) count++;
    if (hasWaterFilter) count++;
    if (hasFirstAid) count++;
    return count;
  };

  const gearLabel = getSharedGearCount() > 0 ? `Compartidor (+${getSharedGearCount()})` : 'Explorador';

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="join-community-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-primary/70 backdrop-blur-sm" />

          <motion.div initial={{ opacity: 0, scale: 0.95, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-surface rounded-xl overflow-hidden max-w-2xl w-full shadow-2xl z-10 border border-outline-variant max-h-[90vh] flex flex-col">

            <button onClick={onClose}
              className="absolute top-4 right-4 bg-surface-container-lowest text-on-surface hover:text-secondary rounded-full p-2 shadow-md transition-colors z-20 focus:outline-none" aria-label="Cerrar">
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 flex-grow overflow-hidden">
              {/* Left panel */}
              <div className="md:col-span-5 bg-primary text-on-primary p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Backpack className="w-8 h-8 text-secondary-fixed-dim" />
                    <span className="font-headline font-semibold text-lg text-secondary-fixed-dim">Lila Club</span>
                  </div>
                  <h3 className="font-headline text-2xl font-bold tracking-tight mb-2">Comunidad de Ahorradores</h3>
                  <p className="text-xs text-on-primary-container leading-relaxed">
                    Al unirte a Lila BackPacker, te integras a un colectivo que comparte equipo pesado, coches y tracks validados de senderistas reales de montaña.
                  </p>
                </div>

                <div className="mt-8 bg-primary-container/80 p-5 rounded-xl border border-on-primary-container/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 rounded-full blur-xl pointer-events-none" />
                  <div className="flex items-center gap-3">
                    <img src={AVATARS[avatarIndex]} alt="Avatar del mochilero"
                      className="w-12 h-12 rounded-full border-2 border-secondary object-cover shrink-0" />
                    <div className="overflow-hidden">
                      <h4 className="font-headline text-sm font-bold text-white truncate">{name || 'Tu Nombre'}</h4>
                      <p className="text-[10px] text-on-primary-container truncate">{bio || 'Tu Biografía'}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-on-primary-container/10 flex justify-between items-center">
                    <span className="text-[11px] text-on-primary-container font-mono">{isJoined ? memberId : 'LILA-XXXXX'}</span>
                    <span className="bg-secondary text-on-secondary text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">{gearLabel}</span>
                  </div>
                </div>
              </div>

              {/* Right panel */}
              <div className="md:col-span-7 p-6 md:p-8 overflow-y-auto flex flex-col justify-center">
                {isJoined ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
                    <BadgeCheck className="w-14 h-14 text-primary mx-auto mb-3" />
                    <h4 className="font-headline text-xl font-bold text-primary">¡Bienvenido a Lila!</h4>
                    <p className="text-sm text-on-surface-variant font-medium mt-1">
                      Identificador de Mochilero: <span className="font-mono text-secondary font-bold">{memberId}</span>
                    </p>
                    <p className="text-xs text-on-surface-variant max-w-sm mx-auto mt-3 leading-relaxed">
                      ¡Tu pasaporte de comunidad está activo! Ya puedes unirte gratis a las rutas compartidas, contactar coordinadores de viaje, proponer trayectos y participar en la mesa comunitaria de equipamiento.
                    </p>
                    <button onClick={onClose} id="join-ready-btn"
                      className="mt-6 px-6 py-2.5 bg-secondary text-on-secondary rounded-lg font-semibold btn-shadow hover:opacity-90 cursor-pointer">
                      Listo, empezar viaje
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleJoinSubmit} className="space-y-4">
                    <div>
                      <h4 className="font-headline text-lg font-bold text-primary mb-1">Crea tu Carnet de Mochilero</h4>
                      <p className="text-xs text-on-surface-variant">Conecta con aventureros y comparte costes del trayecto</p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Elegir preset de Explorador</label>
                      <div className="flex gap-2">
                        {AVATARS.map((url, index) => (
                          <button key={index} type="button" onClick={() => setAvatarIndex(index)}
                            id={`avatar-preset-${index}`}
                            className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${avatarIndex === index ? 'border-secondary scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                            <img src={url} alt={`Opción de avatar ${index + 1}`} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-on-surface-variant mb-1">Nombre Completo *</label>
                        <input type="text" required placeholder="Tu nombre o apodo" id="join-name-input"
                          value={name} onChange={(e) => setName(e.target.value)}
                          className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant mb-1">Email *</label>
                          <input type="email" required placeholder="mochilero@correo.com" id="join-email-input"
                            value={email} onChange={(e) => setEmail(e.target.value)}
                            className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant mb-1">Estado de espíritu</label>
                          <input type="text" placeholder="Ej. Amante de la alta montaña" id="join-bio-input"
                            value={bio} onChange={(e) => setBio(e.target.value)}
                            className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Equipamiento que puedes compartir</label>
                      <div className="grid grid-cols-2 gap-2">
                        {([
                          { checked: hasTent, setter: setHasTent, label: 'Tienda acampada (2p)', id: 'gear-tent' },
                          { checked: hasStove, setter: setHasStove, label: 'Hornillo Campingaz', id: 'gear-stove' },
                          { checked: hasWaterFilter, setter: setHasWaterFilter, label: 'Filtro de Agua', id: 'gear-water' },
                          { checked: hasFirstAid, setter: setHasFirstAid, label: 'Botiquín completo', id: 'gear-firstaid' },
                        ]).map(({ checked, setter, label, id }) => (
                          <label key={id} className="flex items-center gap-2 p-2.5 bg-background border border-outline-variant/60 rounded-lg text-xs cursor-pointer select-none text-on-surface hover:bg-surface-container/30">
                            <input type="checkbox" checked={checked} onChange={(e) => setter(e.target.checked)}
                              id={id} className="rounded text-secondary focus:ring-secondary border-outline-variant" />
                            <span>{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <button type="submit" id="join-submit-btn"
                      className="w-full py-3 bg-secondary text-on-secondary rounded-xl font-semibold btn-shadow hover:opacity-95 transition-all text-center cursor-pointer mt-2">
                      Generar Carnet Mochilero
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
