import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle } from 'lucide-react';
import { Route, Difficulty } from '../types';

interface AddRouteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddRoute: (newRoute: Route) => void;
}

const PRESET_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80', label: 'Alta Montaña' },
  { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80', label: 'Picos Nevados' },
  { url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80', label: 'Valle Verde' },
  { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80', label: 'Costa / Playa' },
] as const;

export default function AddRouteModal({ isOpen, onClose, onAddRoute }: AddRouteModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(60);
  const [originalPrice, setOriginalPrice] = useState<number | undefined>(undefined);
  const [difficulty, setDifficulty] = useState<Difficulty>('Media');
  const [duration, setDuration] = useState('3 días');
  const [image, setImage] = useState(PRESET_IMAGES[0].url);
  const [tip1, setTip1] = useState('');
  const [tip2, setTip2] = useState('');
  const [equipment, setEquipment] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    const tipsArray = [
      tip1 || 'Comprar provisiones en mercados locales de cooperativas.',
      tip2 || 'Preguntar a los pastores locales por manantiales de agua potable certificados.',
    ];

    const equipmentArray = equipment
      ? equipment.split(',').map((item) => item.trim())
      : ['Mochila 40L', 'Zapatillas de trekking', 'Cantimplora 1.5L', 'Capa de lluvia'];

    const badgeLabel = difficulty === 'Difícil' ? 'Épico' : difficulty === 'Media' ? 'Low Cost' : 'Popular';
    const badgeClass = difficulty === 'Difícil'
      ? 'bg-tertiary-fixed text-on-tertiary-fixed'
      : difficulty === 'Media'
        ? 'bg-secondary-fixed text-on-secondary-fixed-variant'
        : 'bg-primary-fixed text-on-primary-fixed';

    const newRoute: Route = {
      id: `route-${Date.now()}`,
      title,
      image,
      price: Number(price) || 50,
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      difficulty,
      duration,
      badge: badgeLabel as Route['badge'],
      badgeColorClass: badgeClass,
      description,
      itinerary: [
        { day: 1, title: 'Llegada y aclimatación', description: 'Reunión en el punto de encuentro inicial y preparación del material común.' },
        { day: 2, title: 'Jornada principal de travesía', description: 'Senderismo por los miradores naturales y acampada regulada de montaña.' },
        { day: 3, title: 'Finalización del recorrido', description: 'Último tramo de descenso y organización de vehículo compartido de vuelta.' },
      ],
      tips: tipsArray,
      equipmentNeeded: equipmentArray,
    };

    onAddRoute(newRoute);
    setIsSuccess(true);
    setTimeout(() => { setIsSuccess(false); resetForm(); onClose(); }, 1500);
  };

  const resetForm = () => {
    setTitle(''); setDescription(''); setPrice(60); setOriginalPrice(undefined);
    setDifficulty('Media'); setDuration('3 días'); setImage(PRESET_IMAGES[0].url);
    setTip1(''); setTip2(''); setEquipment('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="add-route-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-primary/70 backdrop-blur-sm" />

          <motion.div initial={{ opacity: 0, scale: 0.95, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-surface rounded-xl overflow-hidden max-w-lg w-full shadow-2xl z-10 border border-outline-variant max-h-[90vh] flex flex-col">

            <div className="bg-primary text-on-primary px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-headline text-lg font-bold">Proponer Ruta Low-Cost</h3>
                <p className="text-xs text-on-primary-container">Comparte tu conocimiento mochilero con la comunidad</p>
              </div>
              <button onClick={onClose} className="text-on-primary/80 hover:text-white rounded-full p-2 hover:bg-white/10 transition-all focus:outline-none" aria-label="Cerrar">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6" id="add-route-form-container">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle className="w-16 h-16 text-primary mb-4" />
                  <h4 className="font-headline text-xl font-bold text-primary">¡Ruta Registrada!</h4>
                  <p className="text-sm text-on-surface-variant max-w-xs mt-2">Tu ruta ha sido validada e incorporada a la lista de destinos de Lila BackPacker. ¡Muchas gracias por aportar!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1">Nombre de la Ruta/Destino *</label>
                    <input type="text" required placeholder="Ej. Macizo del Moncayo o Sierra de Gredos"
                      id="add-route-title" value={title} onChange={(e) => setTitle(e.target.value)}
                      className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1">Descripción corta *</label>
                    <textarea required rows={3} placeholder="Describe la ruta, el tipo de senderos, alojamiento gratuito o zonas de acampada libre..."
                      id="add-route-description" value={description} onChange={(e) => setDescription(e.target.value)}
                      className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface resize-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1">Precio Estimado ($ USD) *</label>
                      <input type="number" required min={5} id="add-route-price" value={price} onChange={(e) => setPrice(Number(e.target.value))}
                        className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1">Precio Original (opcional)</label>
                      <input type="number" placeholder="Ej. 90" id="add-route-original-price"
                        value={originalPrice || ''} onChange={(e) => setOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                        className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1">Dificultad *</label>
                      <select id="add-route-difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                        className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface cursor-pointer">
                        <option value="Fácil">Fácil (Sencilla)</option>
                        <option value="Media">Media (Moderada)</option>
                        <option value="Difícil">Difícil (Reto)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface-variant mb-1">Duración total *</label>
                      <input type="text" required placeholder="Ej. 2 días" id="add-route-duration" value={duration} onChange={(e) => setDuration(e.target.value)}
                        className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-2">Escenario Ilustrativo *</label>
                    <div className="grid grid-cols-4 gap-2">
                      {PRESET_IMAGES.map((img) => (
                        <button key={img.url} type="button" onClick={() => setImage(img.url)}
                          id={`preset-image-${img.label.toLowerCase().replace(/\s/g, '-')}`}
                          className={`relative h-14 rounded-lg overflow-hidden border-2 transition-all ${image === img.url ? 'border-secondary scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                          <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-primary/20 hover:bg-transparent flex items-end justify-center">
                            <span className="text-[9px] text-white p-0.5 leading-none block bg-primary/40 truncate w-full text-center">{img.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-on-surface-variant">Consejos de Presupuesto Reducido</label>
                    <input type="text" placeholder="Tip 1: Ej. Recargar botellas de agua gratis en la plaza" id="add-route-tip1"
                      value={tip1} onChange={(e) => setTip1(e.target.value)}
                      className="w-full text-xs p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                    <input type="text" placeholder="Tip 2: Ej. Compartir hornillo y pastillas potabilizadoras" id="add-route-tip2"
                      value={tip2} onChange={(e) => setTip2(e.target.value)}
                      className="w-full text-xs p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1">Equipamiento clave (Separado por comas)</label>
                    <input type="text" placeholder="Botas duras, Cantimplora de aluminio, Linterna frontal..." id="add-route-equipment"
                      value={equipment} onChange={(e) => setEquipment(e.target.value)}
                      className="w-full text-xs p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                  </div>
                  <button type="submit" id="add-route-submit-btn"
                    className="w-full py-3 bg-secondary text-on-secondary rounded-xl font-semibold btn-shadow hover:opacity-95 transition-all text-center cursor-pointer mt-4">
                    Publicar Destino Low-Cost
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
