import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Heart } from 'lucide-react';
import { Testimonial } from '../types';

interface AddReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReview: (review: Testimonial) => void;
}

const REVIEWER_PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
] as const;

export default function AddReviewModal({ isOpen, onClose, onAddReview }: AddReviewModalProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Mochilero desde 2024');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !quote) return;

    const newReview: Testimonial = {
      id: `review-${Date.now()}`,
      name,
      role: role || 'Mochilero Activo',
      avatar: REVIEWER_PRESET_IMAGES[avatarIndex],
      quote: `"${quote}"`,
      rating,
    };

    onAddReview(newReview);
    setIsSuccess(true);
    setTimeout(() => { setIsSuccess(false); resetForm(); onClose(); }, 1200);
  };

  const resetForm = () => {
    setName(''); setRole('Mochilero desde 2024'); setQuote(''); setRating(5); setAvatarIndex(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="add-review-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-primary/70 backdrop-blur-sm" />

          <motion.div initial={{ opacity: 0, scale: 0.95, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-surface rounded-xl overflow-hidden max-w-md w-full shadow-2xl z-10 border border-outline-variant max-h-[90vh] flex flex-col">

            <div className="bg-primary text-on-primary px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-headline text-lg font-bold">Dar tu Testimonio</h3>
                <p className="text-xs text-on-primary-container">Cuéntanos tu experiencia de viaje con Lila</p>
              </div>
              <button onClick={onClose} className="text-on-primary/80 hover:text-white rounded-full p-1.5 hover:bg-white/10 transition-all focus:outline-none" aria-label="Cerrar">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6" id="add-review-form-scrollable">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <Heart className="w-14 h-14 text-primary animate-pulse mb-3" />
                  <h4 className="font-headline text-lg font-bold text-primary">¡Muchas Gracias!</h4>
                  <p className="text-xs text-on-surface-variant max-w-xs mt-1">Tu testimonio ha sido registrado con éxito y compartido en la sección comunitaria.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Elegir tu retrato mochilero</label>
                    <div className="flex gap-2.5">
                      {REVIEWER_PRESET_IMAGES.map((url, idx) => (
                        <button key={idx} type="button" onClick={() => setAvatarIndex(idx)}
                          id={`review-avatar-${idx}`}
                          className={`w-11 h-11 rounded-full overflow-hidden border-2 transition-all ${avatarIndex === idx ? 'border-secondary scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                          <img src={url} alt={`Avatar opción ${idx + 1}`} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1">Nombre y Apellido *</label>
                    <input type="text" required placeholder="Ej. Marta G. o Manuel R." id="review-name-input"
                      value={name} onChange={(e) => setName(e.target.value)}
                      className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1">Tu experiencia senderista (Rol)</label>
                    <input type="text" placeholder="Ej. Guía Amateur o Alpinista novato" id="review-role-input"
                      value={role} onChange={(e) => setRole(e.target.value)}
                      className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Tu calificación</label>
                    <div className="flex items-center gap-1" id="review-rating-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} type="button" onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(null)}
                          id={`star-${star}`} className="focus:outline-none transition-transform hover:scale-110">
                          <Star className={`w-6 h-6 ${star <= (hoverRating ?? rating) ? 'fill-yellow-400 text-yellow-400' : 'text-outline-variant'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1">Tu reseña / historia de ruta *</label>
                    <textarea required rows={4} placeholder="Comparte tu experiencia. Qué tal estuvo la logística low-cost, la acampada grupal, la seguridad y el compañerismo..."
                      id="review-quote-input" value={quote} onChange={(e) => setQuote(e.target.value)}
                      className="w-full text-sm p-2.5 bg-background border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none text-on-surface resize-none" />
                  </div>
                  <button type="submit" id="review-submit-btn"
                    className="w-full py-3 bg-secondary text-on-secondary rounded-xl font-semibold btn-shadow hover:opacity-95 transition-all text-center cursor-pointer">
                    Publicar Testimonio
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
