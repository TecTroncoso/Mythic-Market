'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ShieldCheck, Zap, Info, ChevronRight, Gamepad2, ShoppingCart, HelpCircle, MessageSquare, Star } from 'lucide-react';

type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
};

const PRODUCTS = [
  { id: '1', name: '86 Diamonds', price: 1.49, bonus: '8 Diamonds', image: 'https://picsum.photos/seed/mlbb1/100/100' },
  { id: '2', name: '172 Diamonds', price: 2.99, bonus: '16 Diamonds', image: 'https://picsum.photos/seed/mlbb2/100/100' },
  { id: '3', name: '257 Diamonds', price: 4.49, bonus: '24 Diamonds', image: 'https://picsum.photos/seed/mlbb3/100/100' },
  { id: '4', name: '429 Diamonds', price: 7.49, bonus: '40 Diamonds', image: 'https://picsum.photos/seed/mlbb4/100/100' },
  { id: '5', name: '706 Diamonds', price: 11.99, bonus: '66 Diamonds', image: 'https://picsum.photos/seed/mlbb5/100/100' },
  { id: '6', name: '2195 Diamonds', price: 34.99, bonus: '205 Diamonds', image: 'https://picsum.photos/seed/mlbb5/100/100' },
  { id: '7', name: 'Twilight Pass', price: 9.99, bonus: '', image: 'https://picsum.photos/seed/mlbbtp/100/100' },
  { id: '8', name: 'Weekly Diamond Pass', price: 1.99, bonus: 'Save 60%', image: 'https://picsum.photos/seed/mlbbwdp/100/100' },
];

export default function MobileLegendsStore() {
  const [userId, setUserId] = useState('');
  const [zoneId, setZoneId] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [isCharging, setIsCharging] = useState(false);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  useEffect(() => {
    const saved = localStorage.getItem('mythic-reviews');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setTimeout(() => setReviews(parsed), 0);
        }
      } catch (e) {}
    }
  }, []);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return;

    const newReview: Review = {
      id: Date.now().toString(),
      name: newReviewName.trim(),
      rating: newReviewRating,
      text: newReviewText.trim(),
      date: new Date().toLocaleDateString('es-ES')
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('mythic-reviews', JSON.stringify(updated));
    
    setNewReviewName('');
    setNewReviewText('');
    setNewReviewRating(5);
  };

  const handleCheckout = () => {
    if (!userId || !zoneId) {
      alert('Por favor ingresa tu User ID y Zone ID.');
      return;
    }
    if (!selectedProduct) {
      alert('Por favor selecciona un paquete.');
      return;
    }
    setIsCharging(true);
    // Simulate API call to Lootbar proxy
    setTimeout(() => {
      setIsCharging(false);
      alert('Redirigiendo a pasarela de pago (Simulación de Lootbar)...');
    }, 1500);
  };

  const selectedProductData = PRODUCTS.find(p => p.id === selectedProduct);

  return (
    <main className="min-h-screen bg-[#0a0f1a] text-white font-sans selection:bg-[#ffaa00] selection:text-black pb-20">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#121824]/90 backdrop-blur-md border-b border-[#2a3441] shadow-2xl">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#ffaa00] to-[#ff5d00] rounded-xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform">
              <Gamepad2 className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              Mythic Market
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Inicio</a>
            <span className="cursor-not-allowed text-gray-500 flex items-center gap-1" title="Se implementará más tarde">
              Juegos <span className="text-[10px] bg-[#2a3441] text-gray-300 px-1.5 py-0.5 rounded-full">Próximamente</span>
            </span>
            <a href="#" className="text-[#ffaa00]">Mobile Legends</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="text-sm font-semibold bg-[#2a3441] hover:bg-[#344050] px-4 py-2 rounded-lg transition-all">
              Iniciar Sesión
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#182232] to-[#0a0f1a] border-b border-[#1c2534]">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #ffaa00 0%, transparent 70%)' }}></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 relative flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 md:w-48 md:h-48 relative flex items-center justify-center shrink-0">
            <Image 
              src="https://upload.wikimedia.org/wikipedia/en/a/a0/Mobile_Legends_Bang_Bang_2025_logo.png" 
              alt="Mobile Legends: Bang Bang" 
              width={200} 
              height={200} 
              className="w-full h-auto drop-shadow-[0_0_20px_rgba(255,170,0,0.4)]" 
              referrerPolicy="no-referrer" 
            />
          </div>
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1c2534] text-[#ffaa00] text-xs font-bold uppercase tracking-wider mb-4 border border-[#344050]">
              <Zap className="w-3 h-3" /> Entrega Instantánea
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">Mobile Legends: Bang Bang</h2>
            <p className="text-gray-400 max-w-xl text-lg mx-auto md:mx-0">
              Recarga tus Diamantes y Twilight Pass de forma segura. Ingresa tu ID, elige la cantidad y paga mediante nuestros métodos seguros.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8 relative mt-0">
        
        {/* Left Column: Form & Selection */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Step 1: User ID */}
          <section className="bg-[#121824] rounded-2xl p-6 md:p-8 border border-[#1c2534] shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#ffaa00]"></div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#1c2534] flex items-center justify-center font-bold text-[#ffaa00] text-lg border border-[#2a3441]">1</div>
              <h3 className="text-2xl font-bold">Información de la Cuenta</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 block">User ID</label>
                <input 
                  type="text" 
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="Ej. 12345678" 
                  className="w-full bg-[#0a0f1a] border border-[#2a3441] rounded-xl px-4 py-3 md:py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#ffaa00] focus:ring-1 focus:ring-[#ffaa00] transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 block">Zone ID</label>
                <input 
                  type="text" 
                  value={zoneId}
                  onChange={(e) => setZoneId(e.target.value)}
                  placeholder="Ej. (1234)" 
                  className="w-full bg-[#0a0f1a] border border-[#2a3441] rounded-xl px-4 py-3 md:py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#ffaa00] focus:ring-1 focus:ring-[#ffaa00] transition-all"
                />
              </div>
            </div>
            <div className="mt-4 flex items-start gap-2 bg-[#1c2534]/50 p-3 rounded-lg border border-[#2a3441]">
              <Info className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
              <p className="text-xs text-gray-400 leading-relaxed">
                Para encontrar tu User ID, haz clic en tu avatar en la esquina superior izquierda de la pantalla principal del juego. El ID y Zone ID estarán allí (ej. <span className="text-white font-mono bg-[#0a0f1a] px-1 rounded">12345678(1234)</span>).
              </p>
            </div>
          </section>

          {/* Step 2: Select Top-up */}
          <section className="bg-[#121824] rounded-2xl p-6 md:p-8 border border-[#1c2534] shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#ffaa00]"></div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#1c2534] flex items-center justify-center font-bold text-[#ffaa00] text-lg border border-[#2a3441]">2</div>
              <h3 className="text-2xl font-bold">Selecciona una Recarga</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
              {PRODUCTS.map((prod) => {
                const isSelected = selectedProduct === prod.id;
                return (
                  <button
                    key={prod.id}
                    onClick={() => setSelectedProduct(prod.id)}
                    className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 overflow-hidden ${
                      isSelected 
                        ? 'border-[#ffaa00] bg-[#ffaa00]/10 shadow-[0_0_20px_rgba(255,170,0,0.15)] scale-[1.02]' 
                        : 'border-[#2a3441] bg-[#0a0f1a] hover:border-gray-500 hover:bg-[#1c2534]'
                    }`}
                  >
                    {prod.bonus && (
                      <div className="absolute top-0 right-0 bg-[#ff3300] text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">
                        {prod.bonus}
                      </div>
                    )}
                    <Image src={prod.image} alt={`Recarga de ${prod.name}`} width={64} height={64} className="w-12 h-12 md:w-16 md:h-16 mb-3 object-contain drop-shadow-lg" referrerPolicy="no-referrer" />
                    <span className="font-bold text-sm md:text-base text-center line-clamp-2 leading-tight mb-1">{prod.name}</span>
                    <span className={`text-xs font-medium ${isSelected ? 'text-[#ffaa00]' : 'text-gray-400'}`}>
                      US${prod.price.toFixed(2)}
                    </span>
                    {isSelected && (
                      <div className="absolute inset-0 pointer-events-none ring-inset ring-2 ring-[#ffaa00] rounded-xl"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* FAQ Section */}
          <section className="bg-[#121824] rounded-2xl p-6 md:p-8 border border-[#1c2534] shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <HelpCircle className="w-8 h-8 text-[#ffaa00]" />
              <h3 className="text-2xl font-bold">Preguntas Frecuentes</h3>
            </div>
            
            <div className="space-y-4">
              <div className="bg-[#0a0f1a] rounded-xl p-5 border border-[#2a3441]">
                <h4 className="font-bold text-lg mb-2 text-white">¿Cuánto tiempo tarda en llegar mi recarga?</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Las recargas se procesan de forma instantánea. Generalmente, los diamantes o pases se reflejarán en tu cuenta de Mobile Legends en menos de 5 minutos una vez confirmado el pago.
                </p>
              </div>
              
              <div className="bg-[#0a0f1a] rounded-xl p-5 border border-[#2a3441]">
                <h4 className="font-bold text-lg mb-2 text-white">¿Es seguro proveer mi User ID y Zone ID?</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Sí, es un proceso 100% seguro. Solo utilizamos tu User ID y Zone ID para conectarnos con los servidores oficiales y enviar los diamantes directamente a tu cuenta. <strong className="text-gray-300">Nunca te pediremos tu contraseña.</strong>
                </p>
              </div>
              
              <div className="bg-[#0a0f1a] rounded-xl p-5 border border-[#2a3441]">
                <h4 className="font-bold text-lg mb-2 text-white">¿Qué métodos de pago aceptan?</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Aceptamos una gran variedad de métodos de pago seguros, incluyendo tarjetas de crédito, débito, PayPal, y opciones de pago locales dependiendo de tu región, garantizando tu comodidad y seguridad.
                </p>
              </div>
            </div>
          </section>

          {/* Reviews Section */}
          <section className="bg-[#121824] rounded-2xl p-6 md:p-8 border border-[#1c2534] shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <MessageSquare className="w-8 h-8 text-[#ffaa00]" />
              <h3 className="text-2xl font-bold">Reseñas de Clientes</h3>
            </div>
            
            {/* Add Review Form */}
            <form onSubmit={handleAddReview} className="bg-[#0a0f1a] rounded-xl p-5 border border-[#2a3441] mb-8">
              <h4 className="font-bold text-lg mb-4 text-white">Deja tu reseña</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-400 block">Tu Nombre</label>
                  <input 
                    type="text" 
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    placeholder="Ej. Carlos G." 
                    className="w-full bg-[#121824] border border-[#2a3441] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#ffaa00] focus:ring-1 focus:ring-[#ffaa00] transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-400 block">Calificación</label>
                  <div className="flex items-center gap-2 h-[50px]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReviewRating(star)}
                        className={`transition-colors ${star <= newReviewRating ? 'text-[#ffaa00]' : 'text-gray-600 hover:text-[#ffaa00]/70'}`}
                      >
                        <Star className="w-8 h-8 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <label className="text-sm font-semibold text-gray-400 block">Comentario</label>
                <textarea 
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="¿Qué te pareció el servicio?" 
                  className="w-full bg-[#121824] border border-[#2a3441] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#ffaa00] focus:ring-1 focus:ring-[#ffaa00] transition-all min-h-[100px] resize-y"
                  required
                />
              </div>
              <button 
                type="submit"
                className="bg-gradient-to-r from-[#2a3441] to-[#344050] hover:from-[#3a4759] hover:to-[#455469] text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-[#ffaa00]"
              >
                Publicar Reseña
              </button>
            </form>

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <div className="text-center py-8 text-gray-500 border-2 border-dashed border-[#2a3441] rounded-xl">
                  <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-50" />
                  <p className="text-sm font-medium">Aún no hay reseñas. ¡Sé el primero en dejar una!</p>
                </div>
              ) : (
                reviews.map((review) => (
                  <div key={review.id} className="bg-[#0a0f1a] rounded-xl p-5 border border-[#2a3441]">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-bold text-white">{review.name}</div>
                        <div className="text-xs text-gray-500">{review.date}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-[#ffaa00] fill-current' : 'text-gray-700 fill-current'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm mt-3 leading-relaxed whitespace-pre-wrap">{review.text}</p>
                  </div>
                ))
              )}
            </div>
          </section>

        </div>

        {/* Right Column: Checkout Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            
            {/* Summary Card */}
            <div className="bg-[#121824] p-6 lg:p-8 rounded-2xl border border-[#1c2534] shadow-2xl">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-[#ffaa00]" /> Resumen
              </h3>
              
              {selectedProductData ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-[#0a0f1a] p-4 rounded-xl border border-[#2a3441]">
                    <Image src={selectedProductData.image} alt={`Resumen de ${selectedProductData.name}`} width={48} height={48} className="w-12 h-12 rounded bg-[#1c2534] object-contain" referrerPolicy="no-referrer" />
                    <div>
                      <div className="font-bold text-lg">{selectedProductData.name}</div>
                      <div className="text-sm text-gray-400">Mobile Legends</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 py-4 border-y border-[#2a3441]">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Precio</span>
                      <span className="font-medium">US${selectedProductData.price.toFixed(2)}</span>
                    </div>
                    {/* Fake taxes or fees to look realistic */}
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Tarifa de procesamiento</span>
                      <span className="text-green-400">Gratis</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-end pt-2 mb-6">
                    <span className="text-gray-300 font-medium">Total</span>
                    <span className="text-3xl font-black text-[#ffaa00]">US${selectedProductData.price.toFixed(2)}</span>
                  </div>

                  <button 
                    onClick={handleCheckout}
                    disabled={isCharging}
                    className="w-full bg-gradient-to-r from-[#ffaa00] to-[#ff5d00] hover:from-[#ffbf33] hover:to-[#ff7b33] text-black font-black text-lg py-4 rounded-xl shadow-[0_0_20px_rgba(255,170,0,0.4)] transition-all transform hover:scale-[1.02] active:scale-[0.98] flex justify-center items-center gap-2 disabled:opacity-70 disabled:pointer-events-none"
                  >
                    {isCharging ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-black" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Procesando...
                      </span>
                    ) : (
                      <>Comprar Ahora <ChevronRight className="w-5 h-5" /></>
                    )}
                  </button>
                  <p className="text-[11px] text-gray-500 text-center mt-4">
                    Al hacer clic en Comprar, aceptas que la venta puede ser gestionada mediante socios externos (ej. Lootbar API).
                  </p>
                </div>
              ) : (
                <div className="h-48 flex items-center justify-center border-2 border-dashed border-[#2a3441] rounded-xl flex-col gap-3">
                  <ShoppingCart className="w-8 h-8 text-gray-600" />
                  <span className="text-gray-500 font-medium text-sm">Selecciona un producto <br/>para ver el resumen</span>
                </div>
              )}
            </div>

            {/* Trust Badges */}
            <div className="bg-[#121824] p-5 rounded-xl border border-[#1c2534] flex items-center gap-4">
              <ShieldCheck className="w-10 h-10 text-green-500 shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Pagos 100% Seguros</h4>
                <p className="text-xs text-gray-400 mt-1">Tus datos están encriptados y protegidos mediante pasarelas verificadas.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
