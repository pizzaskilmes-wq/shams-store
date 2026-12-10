import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  Settings,
  LogOut,
  Check,
  Upload,
  Eye,
  Play,
  Sparkles,
  Truck,
  Instagram,
  MessageCircle,
  Lock,
  Palette,
  Image as ImageIcon,
  Video,
  Type,
  Clock,
  ChevronLeft,
  ChevronRight,
  RotateCcw
} from 'lucide-react';

const DEFAULT_CONFIG = {
  brandName: 'SHAMS',
  logoUrl: '',
  whatsappNumber: '5491100000000',
  whatsappIntroText: 'Hola SHAMS! Quiero finalizar mi pedido del nuevo drop:',
  introEnabled: true,
  introVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-walking-in-the-rain-at-night-4341-large.mp4',
  introButtonText: 'COMENZAR',
  introSubtitle: 'DROP 01 // EDICIÓN LIMITADA',
  marqueeText: 'ENVÍOS A TODA ARGENTINA  •  NUEVO DROP DISPONIBLE  •  EDICIÓN LIMITADA  •  ENVÍOS A TODA ARGENTINA  •  ',
  heroVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-urban-fashion-model-posing-in-neon-light-34487-large.mp4',
  heroTag: '[ NUEVO LANZAMIENTO // 2026 ]',
  heroTitle: 'SHAMS DROP 01™',
  heroSubtitle: 'PRENDAS PESADAS. CORTES OVERSIZE. DISEÑADO PARA LA CALLE.',
  collectionTitle: 'NEW COLLECTION',
  collectionSubtitle: 'DROP LIMITADO — HASTA AGOTAR STOCK',
  featuredProductId: 'prod-1',
  lookbookVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-skateboarder-performing-tricks-at-night-4347-large.mp4',
  lookbookTitle: 'HECHO PARA DURAR // LOOKBOOK',
  lookbookImages: [
    'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80'
  ],
  popupEnabled: true,
  popupDelaySeconds: 27,
  popupImageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=80',
  popupFallbackTitle: '30% OFF FLASH DROP',
  popupFallbackSubtitle: 'Comprando en los próximos 10 minutos con código: SHAMS30',
  instagramUrl: 'https://instagram.com',
  tiktokUrl: 'https://tiktok.com',
  contactEmail: 'contacto@shamswear.com',
  footerTagline: 'SHAMS STREETWEAR ARGENTINA — TODOS LOS DERECHOS RESERVADOS.',
  colors: {
    bgPrimary: '#0e1116',
    bgSecondary: '#181e26',
    cardBg: '#222b36',
    textPrimary: '#f4f6f8',
    textSecondary: '#94a3b8',
    accent: '#ffffff',
    accentText: '#0e1116'
  },
  products: [
    {
      id: 'prod-1',
      name: 'PUFFER ARTIC 01™',
      price: 145000,
      tag: 'DESTACADO',
      description: 'Campera puffer de alto abrigo con relleno térmico premium, cuello alto protector y calce boxy oversize.',
      shippingInfo: 'Envío gratis a todo el país vía Correo Argentino / Andreani (3 a 5 días hábiles).',
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'prod-2',
      name: 'HOODIE HEAVYWEIGHT 500G',
      price: 78000,
      tag: 'NEW',
      description: 'Buzo canguro en frisa pesada de 500 gramos 100% algodón peinado. Estampa en serigrafía de alta densidad.',
      shippingInfo: 'Envío a toda Argentina. Despacho dentro de las 24hs hábiles.',
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'prod-3',
      name: 'TEE BOXY GRAFFITI EDITION',
      price: 42000,
      tag: 'LIMITED',
      description: 'Remera corte boxy fit con hombros caídos y cuello ribb ancho. Algodón jersey 24/1 pesado.',
      shippingInfo: 'Envío a todo el país. Retiro sin cargo en punto de entrega.',
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'prod-4',
      name: 'CARGO PARACHUTE PANTS',
      price: 92000,
      tag: 'DROP 01',
      description: 'Pantalón cargo técnico con bolsillos laterales con fuelle, ajustes en botamanga y cintura regulable.',
      shippingInfo: 'Envío gratis a toda Argentina.',
      sizes: ['38', '40', '42', '44'],
      images: [
        'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 'prod-5',
      name: 'ZIP HOODIE WASHED BLACK',
      price: 84000,
      tag: 'NEW',
      description: 'Campera con cierre metálico YKK, lavado ácido artesanal y capucha doble forrada.',
      shippingInfo: 'Envíos a todo el país con seguimiento.',
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=80'
      ]
    }
  ]
};

export default function App() {
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('shams_store_config_v1');
      return saved ? { ...DEFAULT_CONFIG, ...JSON.parse(saved) } : DEFAULT_CONFIG;
    } catch {
      return DEFAULT_CONFIG;
    }
  });

  const [enteredStore, setEnteredStore] = useState(!config.introEnabled);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Auth & CEO states
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isCeo, setIsCeo] = useState(false);
  const [ceoDrawerOpen, setCeoDrawerOpen] = useState(false);
  const [ceoTab, setCeoTab] = useState('general');

  // 27-second promo popup
  const [showPromoPopup, setShowPromoPopup] = useState(false);
  const popupTriggeredRef = useRef(false);

  // Save config changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('shams_store_config_v1', JSON.stringify(config));
    } catch (e) {
      console.warn('No se pudo guardar en localStorage (posible archivo muy grande):', e);
    }
  }, [config]);

  // Trigger promo popup 27 seconds after entering the store
  useEffect(() => {
    if (!enteredStore || !config.popupEnabled || popupTriggeredRef.current) return;
    const delayMs = (Number(config.popupDelaySeconds) || 27) * 1000;
    const timer = setTimeout(() => {
      setShowPromoPopup(true);
      popupTriggeredRef.current = true;
    }, delayMs);
    return () => clearTimeout(timer);
  }, [enteredStore, config.popupEnabled, config.popupDelaySeconds]);

  const handleEnterStore = () => {
    setEnteredStore(true);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (usernameInput.trim() === 'Shams' && passwordInput === 'Santino') {
      setIsCeo(true);
      setLoginModalOpen(false);
      setCeoDrawerOpen(true);
      setLoginError('');
      setUsernameInput('');
      setPasswordInput('');
    } else {
      setLoginError('Usuario o contraseña incorrectos.');
    }
  };

  const handleFileUpload = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      callback(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes?.[0] || 'U');
    setActiveImageIdx(0);
  };

  const addToCart = (product, size) => {
    const chosenSize = size || product.sizes?.[0] || 'U';
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.id === product.id && item.size === chosenSize
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].qty += 1;
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: Number(product.price),
          size: chosenSize,
          image: product.images?.[0] || '',
          qty: 1
        }
      ];
    });
    setSelectedProduct(null);
    setCartOpen(true);
  };

  const updateCartQty = (idx, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const handleCheckoutWhatsApp = () => {
    if (cart.length === 0) return;
    const cleanPhone = String(config.whatsappNumber).replace(/\D/g, '');
    const lines = cart.map(
      (item, i) =>
        `${i + 1}. *${item.name}* | Talle: *${item.size}* | Cant: ${item.qty} — $${(
          item.price * item.qty
        ).toLocaleString('es-AR')}`
    );
    const fullMessage = `${config.whatsappIntroText}\n\n${lines.join(
      '\n'
    )}\n\n*TOTAL: $${cartTotal.toLocaleString('es-AR')}*`;
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(fullMessage)}`;
    window.open(url, '_blank');
  };

  const formatPrice = (val) => `$${Number(val || 0).toLocaleString('es-AR')}`;

  const featuredProduct =
    config.products.find((p) => p.id === config.featuredProductId) || config.products[0];

  const { colors } = config;

  // =========================================================================
  // 1. INTRO SCREEN (GAME STYLE)
  // =========================================================================
  if (!enteredStore && config.introEnabled) {
    return (
      <div className="fixed inset-0 z-50 bg-black text-white flex flex-col items-center justify-center overflow-hidden select-none">
        {config.introVideoUrl && (
          <video
            key={config.introVideoUrl}
            src={config.introVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-75"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />

        {/* Scanlines retro game texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 3px)'
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-xl">
          <div className="text-xs tracking-[0.35em] uppercase text-white/75 mb-4 font-mono border border-white/25 px-3 py-1 backdrop-blur-sm">
            {config.introSubtitle}
          </div>

          {config.logoUrl ? (
            <img
              src={config.logoUrl}
              alt={config.brandName}
              className="h-24 md:h-32 object-contain mb-8 drop-shadow-[0_0_25px_rgba(255,255,255,0.35)]"
            />
          ) : (
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-8 drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              {config.brandName}
            </h1>
          )}

          <button
            onClick={handleEnterStore}
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-white text-black font-black tracking-[0.25em] uppercase text-sm md:text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-[0_0_35px_rgba(255,255,255,0.45)] cursor-pointer"
          >
            <Play className="w-4 h-4 fill-black" />
            <span>{config.introButtonText}</span>
          </button>

          <p className="mt-6 text-[11px] font-mono tracking-widest text-white/50 uppercase animate-pulse">
            [ PRESS START TO ENTER DROP ]
          </p>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. MAIN STOREFRONT
  // =========================================================================
  return (
    <div
      style={{ backgroundColor: colors.bgPrimary, color: colors.textPrimary }}
      className="min-h-screen font-sans selection:bg-white selection:text-black transition-colors duration-300"
    >
      {/* TOP MOVING MARQUEE BAR */}
      <div
        style={{ backgroundColor: colors.accent, color: colors.accentText }}
        className="w-full overflow-hidden py-1.5 text-[11px] font-black tracking-[0.22em] uppercase border-b border-white/10"
      >
        <div className="animate-marquee whitespace-nowrap flex">
          <span className="mx-4">{config.marqueeText}</span>
          <span className="mx-4">{config.marqueeText}</span>
          <span className="mx-4">{config.marqueeText}</span>
          <span className="mx-4">{config.marqueeText}</span>
        </div>
      </div>

      {/* HEADER */}
      <header
        style={{ backgroundColor: `${colors.bgPrimary}dd` }}
        className="sticky top-0 z-30 backdrop-blur-md border-b border-white/10 px-4 md:px-10 py-3.5 flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          {config.logoUrl ? (
            <img src={config.logoUrl} alt={config.brandName} className="h-9 object-contain" />
          ) : (
            <span className="text-2xl md:text-3xl font-black tracking-tighter uppercase">
              {config.brandName}
            </span>
          )}
          <span
            style={{ color: colors.textSecondary }}
            className="hidden sm:inline-block text-[11px] font-mono tracking-widest uppercase border-l border-white/15 pl-4"
          >
            OFFICIAL DROP
          </span>
        </div>

        <div className="flex items-center gap-3">
          {config.introEnabled && (
            <button
              onClick={() => setEnteredStore(false)}
              title="Ver Intro"
              className="hidden md:flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1.5 border border-white/15 hover:border-white/40 transition cursor-pointer"
            >
              <Play className="w-3 h-3" /> INTRO
            </button>
          )}

          {/* CEO LOGIN OR PANEL BUTTON */}
          {!isCeo ? (
            <button
              onClick={() => setLoginModalOpen(true)}
              className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest px-3 py-1.5 border border-white/20 hover:bg-white hover:text-black transition cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              LOGIN
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCeoDrawerOpen(true)}
                className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider px-3 py-1.5 bg-emerald-400 text-black hover:bg-emerald-300 transition shadow-lg cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                EDITAR WEB (CEO)
              </button>
              <button
                onClick={() => {
                  setIsCeo(false);
                  setCeoDrawerOpen(false);
                }}
                title="Cerrar sesión CEO"
                className="p-1.5 border border-white/20 hover:bg-red-500/20 hover:border-red-400 text-white/80 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* CART BUTTON */}
          <button
            onClick={() => setCartOpen(true)}
            style={{ backgroundColor: colors.accent, color: colors.accentText }}
            className="relative flex items-center gap-2 px-3.5 py-1.5 font-black text-xs uppercase tracking-wider hover:opacity-90 transition cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">CARRITO</span>
            <span className="px-1.5 py-0.5 text-[10px] bg-black/20 rounded-sm">{cartCount}</span>
          </button>
        </div>
      </header>

      {/* HERO SECTION (VIDEO + BRAND ANNOUNCEMENT) */}
      <section className="relative w-full h-[78vh] md:h-[85vh] flex items-end overflow-hidden border-b border-white/10">
        {config.heroVideoUrl && (
          <video
            key={config.heroVideoUrl}
            src={config.heroVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${colors.bgPrimary} 5%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.5) 100%)`
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-10 pb-12 md:pb-16">
          <div className="inline-block font-mono text-xs tracking-[0.25em] uppercase px-3 py-1 mb-4 bg-black/60 border border-white/20 backdrop-blur-sm">
            {config.heroTag}
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] max-w-4xl">
            {config.heroTitle}
          </h1>
          <p
            style={{ color: colors.textSecondary }}
            className="mt-4 text-sm md:text-base font-mono uppercase tracking-widest max-w-xl"
          >
            {config.heroSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#drop-section"
              style={{ backgroundColor: colors.accent, color: colors.accentText }}
              className="px-7 py-3.5 font-black text-xs uppercase tracking-[0.2em] hover:opacity-90 transition"
            >
              VER NUEVO DROP
            </a>
          </div>
        </div>
      </section>

      {/* DROP COLLECTION SECTION (EDITORIAL GRID INSPIRED BY REFERENCE) */}
      <section
        id="drop-section"
        style={{ backgroundColor: colors.bgSecondary }}
        className="py-14 md:py-20 px-4 md:px-10 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                {config.collectionTitle}
              </h2>
              <p
                style={{ color: colors.textSecondary }}
                className="text-xs font-mono uppercase tracking-[0.2em] mt-1"
              >
                {config.collectionSubtitle}
              </p>
            </div>
            <div
              style={{ color: colors.textSecondary }}
              className="text-xs font-mono uppercase tracking-widest"
            >
              [ TOCÁ CUALQUIER PRENDA PARA VER DETALLES Y TALLES ]
            </div>
          </div>

          {/* FEATURED LARGE CARD + SMALLER DROP ITEMS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Large Featured Product Card (Left 5 cols) */}
            {featuredProduct && (
              <div
                onClick={() => openProductModal(featuredProduct)}
                style={{ backgroundColor: colors.cardBg }}
                className="lg:col-span-5 group relative overflow-hidden border border-white/10 cursor-pointer flex flex-col justify-between min-h-[460px]"
              >
                <img
                  src={featuredProduct.images?.[0]}
                  alt={featuredProduct.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                <div className="relative z-10 p-5 flex justify-between items-start">
                  <span
                    style={{ backgroundColor: colors.accent, color: colors.accentText }}
                    className="px-2.5 py-1 text-[10px] font-black uppercase tracking-widest"
                  >
                    {featuredProduct.tag || 'FEATURED'}
                  </span>
                  <span className="bg-black/60 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[10px] font-mono uppercase">
                    VER PRENDA +
                  </span>
                </div>

                <div className="relative z-10 p-6">
                  <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
                    {featuredProduct.name}
                  </h3>
                  <p className="text-white/75 text-xs mt-1 line-clamp-2">
                    {featuredProduct.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-white">
                      {formatPrice(featuredProduct.price)}
                    </span>
                    <span
                      style={{ backgroundColor: colors.accent, color: colors.accentText }}
                      className="px-4 py-2 text-xs font-black uppercase tracking-wider"
                    >
                      ELEGIR TALLE
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Grid of All Products (Right 7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
              {config.products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => openProductModal(product)}
                  style={{ backgroundColor: colors.cardBg }}
                  className="group border border-white/10 overflow-hidden cursor-pointer flex flex-col justify-between hover:border-white/40 transition"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-black/30">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.tag && (
                      <span className="absolute top-2.5 left-2.5 bg-black/75 backdrop-blur-sm text-white px-2 py-0.5 text-[9px] font-mono uppercase tracking-widest border border-white/15">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-3.5">
                    <h4 className="font-black text-xs md:text-sm uppercase tracking-tight truncate">
                      {product.name}
                    </h4>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span
                        style={{ color: colors.textSecondary }}
                        className="font-mono text-xs font-bold"
                      >
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-[10px] font-mono uppercase underline opacity-75 group-hover:opacity-100">
                        + INFO
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LOOKBOOK VIDEO + MODEL GALLERY SECTION */}
      <section
        style={{ backgroundColor: colors.bgPrimary }}
        className="py-14 md:py-20 px-4 md:px-10 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8">
            {config.lookbookTitle}
          </h2>

          {/* Editorial Video Banner */}
          {config.lookbookVideoUrl && (
            <div className="relative w-full h-[45vh] md:h-[60vh] overflow-hidden border border-white/15 mb-8">
              <video
                key={config.lookbookVideoUrl}
                src={config.lookbookVideoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 font-mono text-xs uppercase tracking-[0.25em] bg-black/60 px-3 py-1.5 border border-white/20">
                {config.brandName} // CAMPAIGN FILM
              </div>
            </div>
          )}

          {/* Models Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {config.lookbookImages.map((imgUrl, idx) => (
              <div
                key={idx}
                className="relative aspect-[3/4] overflow-hidden border border-white/10 group"
              >
                <img
                  src={imgUrl}
                  alt={`Lookbook ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2.5 right-2.5 bg-black/70 px-2 py-0.5 text-[10px] font-mono">
                  LOOK 0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER (SOCIALS & CONTACT) */}
      <footer
        style={{ backgroundColor: colors.bgSecondary }}
        className="py-12 px-4 md:px-10 text-xs font-mono"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="text-2xl font-black tracking-tighter uppercase font-sans mb-2">
              {config.brandName}
            </div>
            <p style={{ color: colors.textSecondary }}>{config.footerTagline}</p>
            <p style={{ color: colors.textSecondary }} className="mt-1">
              CONTACTO: {config.contactEmail}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {config.instagramUrl && (
              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 border border-white/20 hover:bg-white hover:text-black transition uppercase"
              >
                <Instagram className="w-4 h-4" /> INSTAGRAM
              </a>
            )}
            {config.tiktokUrl && (
              <a
                href={config.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 border border-white/20 hover:bg-white hover:text-black transition uppercase"
              >
                TIKTOK
              </a>
            )}
            <a
              href={`https://wa.me/${String(config.whatsappNumber).replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500 text-black font-bold hover:bg-emerald-400 transition uppercase"
            >
              <MessageCircle className="w-4 h-4" /> WHATSAPP DIRECTO
            </a>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* PRODUCT DETAIL MODAL                                                  */}
      {/* ===================================================================== */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div
            style={{ backgroundColor: colors.bgSecondary, color: colors.textPrimary }}
            className="relative w-full max-w-4xl border border-white/20 shadow-2xl overflow-hidden my-auto"
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 p-2 bg-black/70 text-white hover:bg-white hover:text-black transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left: Multi-Image Gallery */}
              <div className="relative bg-black flex flex-col justify-between">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={selectedProduct.images?.[activeImageIdx] || selectedProduct.images?.[0]}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                  {selectedProduct.images?.length > 1 && (
                    <>
                      <button
                        onClick={() =>
                          setActiveImageIdx((prev) =>
                            prev === 0 ? selectedProduct.images.length - 1 : prev - 1
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/65 text-white hover:bg-white hover:text-black transition cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          setActiveImageIdx((prev) =>
                            prev === selectedProduct.images.length - 1 ? 0 : prev + 1
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/65 text-white hover:bg-white hover:text-black transition cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {selectedProduct.images?.length > 1 && (
                  <div className="flex gap-2 p-3 bg-black/90 overflow-x-auto">
                    {selectedProduct.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImageIdx(i)}
                        className={`w-14 h-16 shrink-0 border-2 overflow-hidden cursor-pointer ${
                          activeImageIdx === i ? 'border-white' : 'border-transparent opacity-50'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Info, Sizes, Shipping & Add to Cart */}
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 bg-white/10">
                    {selectedProduct.tag || config.brandName}
                  </span>
                  <h3 className="text-3xl font-black uppercase tracking-tight mt-3">
                    {selectedProduct.name}
                  </h3>
                  <div className="text-2xl font-mono font-black mt-2">
                    {formatPrice(selectedProduct.price)}
                  </div>

                  <p
                    style={{ color: colors.textSecondary }}
                    className="mt-4 text-sm leading-relaxed"
                  >
                    {selectedProduct.description}
                  </p>

                  {/* Size Selector */}
                  <div className="mt-6">
                    <label className="block text-xs font-mono uppercase tracking-widest mb-2">
                      SELECCIONÁ TU TALLE:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {(selectedProduct.sizes || ['S', 'M', 'L', 'XL']).map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          style={
                            selectedSize === sz
                              ? { backgroundColor: colors.accent, color: colors.accentText }
                              : {}
                          }
                          className={`px-4 py-2 font-mono text-xs font-bold border transition cursor-pointer ${
                            selectedSize === sz
                              ? 'border-white'
                              : 'border-white/25 hover:border-white'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Conditions */}
                  <div className="mt-6 p-3.5 bg-black/30 border border-white/10 flex items-start gap-3">
                    <Truck className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
                    <div className="text-xs leading-relaxed">
                      <span className="font-bold uppercase block mb-0.5">
                        Condiciones de Envío
                      </span>
                      <span style={{ color: colors.textSecondary }}>
                        {selectedProduct.shippingInfo}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => addToCart(selectedProduct, selectedSize)}
                  style={{ backgroundColor: colors.accent, color: colors.accentText }}
                  className="mt-8 w-full py-4 font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  AGREGAR AL CARRITO — {formatPrice(selectedProduct.price)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SHOPPING CART DRAWER + WHATSAPP CHECKOUT                              */}
      {/* ===================================================================== */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex justify-end">
          <div
            style={{ backgroundColor: colors.bgSecondary, color: colors.textPrimary }}
            className="w-full max-w-md h-full border-l border-white/15 flex flex-col justify-between p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5" /> TU CARRITO ({cartCount})
                </h3>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1.5 hover:bg-white/10 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-20 text-center font-mono text-xs uppercase tracking-widest opacity-60">
                  Tu carrito está vacío. Explorá el drop para sumar prendas.
                </div>
              ) : (
                <div className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                  {cart.map((item, idx) => (
                    <div
                      key={`${item.id}-${item.size}`}
                      className="flex gap-3.5 p-3 bg-black/30 border border-white/10"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-20 object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-black text-xs uppercase truncate">{item.name}</h4>
                        <p className="text-[11px] font-mono opacity-75 mt-0.5">
                          TALLE: <strong>{item.size}</strong>
                        </p>
                        <p className="text-xs font-mono font-bold mt-1">
                          {formatPrice(item.price * item.qty)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateCartQty(idx, -1)}
                            className="p-1 border border-white/20 hover:bg-white hover:text-black cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono px-1">{item.qty}</span>
                          <button
                            onClick={() => updateCartQty(idx, 1)}
                            className="p-1 border border-white/20 hover:bg-white hover:text-black cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(idx)}
                        className="text-white/50 hover:text-red-400 self-start p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-white/15">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-xs uppercase tracking-widest">TOTAL PEDIDO</span>
                  <span className="text-2xl font-black font-mono">{formatPrice(cartTotal)}</span>
                </div>
                <button
                  onClick={handleCheckoutWhatsApp}
                  className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition shadow-lg cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  FINALIZAR COMPRA POR WHATSAPP
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 27-SECOND PROMOTIONAL POPUP                                           */}
      {/* ===================================================================== */}
      {showPromoPopup && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-md w-full bg-zinc-900 border-2 border-white shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden">
            {/* Close X button */}
            <button
              onClick={() => setShowPromoPopup(false)}
              aria-label="Cerrar promoción"
              className="absolute top-3 right-3 z-20 w-9 h-9 bg-black text-white border border-white/40 hover:bg-white hover:text-black flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {config.popupImageUrl ? (
              <div className="relative">
                <img
                  src={config.popupImageUrl}
                  alt="Promoción Especial"
                  className="w-full max-h-[75vh] object-cover"
                />
              </div>
            ) : (
              <div className="p-10 text-center">
                <Sparkles className="w-10 h-10 mx-auto mb-3 text-yellow-400" />
                <h3 className="text-3xl font-black uppercase">{config.popupFallbackTitle}</h3>
                <p className="mt-2 text-sm text-white/80">{config.popupFallbackSubtitle}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CEO LOGIN MODAL                                                       */}
      {/* ===================================================================== */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm bg-zinc-950 border border-white/25 p-7 text-white shadow-2xl">
            <button
              onClick={() => {
                setLoginModalOpen(false);
                setLoginError('');
              }}
              className="absolute top-4 right-4 text-white/60 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
              <Lock className="w-4 h-4" /> ACCESO CEO
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight mb-5">
              PANEL DE CONTROL
            </h3>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider mb-1 text-white/70">
                  Usuario
                </label>
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Ingresá tu usuario"
                  className="w-full px-3.5 py-2.5 bg-white/5 border border-white/20 text-sm focus:outline-none focus:border-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider mb-1 text-white/70">
                  Contraseña
                </label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-white/5 border border-white/20 text-sm focus:outline-none focus:border-white"
                  required
                />
              </div>

              {loginError && (
                <p className="text-xs font-mono text-red-400 bg-red-500/10 border border-red-500/30 px-3 py-2">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-white text-black font-black text-xs uppercase tracking-[0.2em] hover:bg-white/90 transition cursor-pointer"
              >
                INGRESAR COMO CEO
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CEO FULL CUSTOMIZATION DRAWER                                         */}
      {/* ===================================================================== */}
      {isCeo && ceoDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-2xl h-full bg-zinc-950 text-white border-l border-white/20 flex flex-col justify-between shadow-2xl">
            {/* Drawer Header */}
            <div className="p-5 border-b border-white/15 flex items-center justify-between bg-zinc-900">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block">
                  SESIÓN ACTIVA: SHAMS (CEO)
                </span>
                <h3 className="text-xl font-black uppercase tracking-tight">
                  EDITOR TOTAL DE LA TIENDA
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (window.confirm('¿Restaurar todos los valores originales de fábrica?')) {
                      setConfig(DEFAULT_CONFIG);
                    }
                  }}
                  title="Restaurar valores por defecto"
                  className="px-2.5 py-1.5 text-[10px] font-mono uppercase border border-white/20 hover:bg-white/10 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
                <button
                  onClick={() => setCeoDrawerOpen(false)}
                  className="p-2 bg-white text-black hover:bg-white/80 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex overflow-x-auto border-b border-white/15 bg-zinc-900/60 px-3 gap-1 shrink-0">
              {[
                { id: 'general', label: 'Marca & WhatsApp', icon: Type },
                { id: 'videos', label: 'Intro & Videos', icon: Video },
                { id: 'products', label: 'Drop & Prendas', icon: ShoppingBag },
                { id: 'lookbook', label: 'Modelos & Redes', icon: ImageIcon },
                { id: 'popup', label: 'Cartel 27s', icon: Clock },
                { id: 'colors', label: 'Colores & Fondos', icon: Palette }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setCeoTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-3 text-xs font-mono uppercase whitespace-nowrap border-b-2 transition cursor-pointer ${
                      ceoTab === tab.id
                        ? 'border-emerald-400 text-emerald-400 font-bold'
                        : 'border-transparent text-white/60 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm">
              {/* TAB 1: GENERAL & WHATSAPP */}
              {ceoTab === 'general' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                      Nombre de la Marca
                    </label>
                    <input
                      type="text"
                      value={config.brandName}
                      onChange={(e) => setConfig({ ...config, brandName: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                      Logo (Subir imagen o pegar URL — vacío usa texto)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={config.logoUrl}
                        onChange={(e) => setConfig({ ...config, logoUrl: e.target.value })}
                        placeholder="https://... o subí archivo"
                        className="flex-1 px-3 py-2 bg-white/5 border border-white/20 text-xs"
                      />
                      <label className="px-3 py-2 bg-white text-black font-bold text-xs uppercase cursor-pointer flex items-center gap-1">
                        <Upload className="w-3.5 h-3.5" /> Subir
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e.target.files?.[0], (url) =>
                              setConfig({ ...config, logoUrl: url })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                    <h4 className="font-black text-xs uppercase text-emerald-400">
                      Configuración de WhatsApp para recibir pedidos
                    </h4>
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-white/70 mb-1">
                        Número de WhatsApp (con código país, ej: 5491122334455)
                      </label>
                      <input
                        type="text"
                        value={config.whatsappNumber}
                        onChange={(e) => setConfig({ ...config, whatsappNumber: e.target.value })}
                        className="w-full px-3 py-2 bg-black/50 border border-white/20 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-white/70 mb-1">
                        Encabezado del mensaje automático
                      </label>
                      <input
                        type="text"
                        value={config.whatsappIntroText}
                        onChange={(e) =>
                          setConfig({ ...config, whatsappIntroText: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-black/50 border border-white/20 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                      Tira superior en movimiento (Marquee)
                    </label>
                    <input
                      type="text"
                      value={config.marqueeText}
                      onChange={(e) => setConfig({ ...config, marqueeText: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                        Etiqueta Hero
                      </label>
                      <input
                        type="text"
                        value={config.heroTag}
                        onChange={(e) => setConfig({ ...config, heroTag: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                        Título Principal Hero
                      </label>
                      <input
                        type="text"
                        value={config.heroTitle}
                        onChange={(e) => setConfig({ ...config, heroTitle: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                      Subtítulo Hero
                    </label>
                    <input
                      type="text"
                      value={config.heroSubtitle}
                      onChange={(e) => setConfig({ ...config, heroSubtitle: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: INTRO & VIDEOS */}
              {ceoTab === 'videos' && (
                <div className="space-y-6">
                  <div className="p-4 border border-white/15 bg-white/5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black uppercase text-xs">
                        1. Pantalla Intro tipo Videojuego (10s)
                      </h4>
                      <label className="flex items-center gap-2 text-xs font-mono cursor-pointer">
                        <input
                          type="checkbox"
                          checked={config.introEnabled}
                          onChange={(e) =>
                            setConfig({ ...config, introEnabled: e.target.checked })
                          }
                        />
                        Activada
                      </label>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-white/70 mb-1">
                        Video de Intro (Link MP4 o subir desde tu equipo)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={config.introVideoUrl}
                          onChange={(e) =>
                            setConfig({ ...config, introVideoUrl: e.target.value })
                          }
                          className="flex-1 px-3 py-2 bg-black/50 border border-white/20 text-xs"
                        />
                        <label className="px-3 py-2 bg-white text-black font-bold text-xs uppercase cursor-pointer flex items-center gap-1">
                          <Upload className="w-3.5 h-3.5" /> Video
                          <input
                            type="file"
                            accept="video/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(e.target.files?.[0], (url) =>
                                setConfig({ ...config, introVideoUrl: url })
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-white/70 mb-1">
                          Texto Botón Intro
                        </label>
                        <input
                          type="text"
                          value={config.introButtonText}
                          onChange={(e) =>
                            setConfig({ ...config, introButtonText: e.target.value })
                          }
                          className="w-full px-3 py-2 bg-black/50 border border-white/20 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-white/70 mb-1">
                          Subtítulo Superior Intro
                        </label>
                        <input
                          type="text"
                          value={config.introSubtitle}
                          onChange={(e) =>
                            setConfig({ ...config, introSubtitle: e.target.value })
                          }
                          className="w-full px-3 py-2 bg-black/50 border border-white/20 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border border-white/15 bg-white/5 space-y-3">
                    <h4 className="font-black uppercase text-xs">
                      2. Video Principal de Portada (Al entrar a la tienda)
                    </h4>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={config.heroVideoUrl}
                        onChange={(e) => setConfig({ ...config, heroVideoUrl: e.target.value })}
                        className="flex-1 px-3 py-2 bg-black/50 border border-white/20 text-xs"
                      />
                      <label className="px-3 py-2 bg-white text-black font-bold text-xs uppercase cursor-pointer flex items-center gap-1">
                        <Upload className="w-3.5 h-3.5" /> Video
                        <input
                          type="file"
                          accept="video/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e.target.files?.[0], (url) =>
                              setConfig({ ...config, heroVideoUrl: url })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div className="p-4 border border-white/15 bg-white/5 space-y-3">
                    <h4 className="font-black uppercase text-xs">
                      3. Video Inferior (Sección Lookbook / Modelos)
                    </h4>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={config.lookbookVideoUrl}
                        onChange={(e) =>
                          setConfig({ ...config, lookbookVideoUrl: e.target.value })
                        }
                        className="flex-1 px-3 py-2 bg-black/50 border border-white/20 text-xs"
                      />
                      <label className="px-3 py-2 bg-white text-black font-bold text-xs uppercase cursor-pointer flex items-center gap-1">
                        <Upload className="w-3.5 h-3.5" /> Video
                        <input
                          type="file"
                          accept="video/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e.target.files?.[0], (url) =>
                              setConfig({ ...config, lookbookVideoUrl: url })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: PRODUCTS & DROP */}
              {ceoTab === 'products' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-white/70 mb-1">
                        Título Sección Drop
                      </label>
                      <input
                        type="text"
                        value={config.collectionTitle}
                        onChange={(e) =>
                          setConfig({ ...config, collectionTitle: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-white/70 mb-1">
                        Producto Destacado Grande
                      </label>
                      <select
                        value={config.featuredProductId}
                        onChange={(e) =>
                          setConfig({ ...config, featuredProductId: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-zinc-900 border border-white/20 text-xs"
                      >
                        {config.products.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const newProd = {
                        id: `prod-${Date.now()}`,
                        name: 'NUEVA PRENDA DROP',
                        price: 55000,
                        tag: 'NEW',
                        description: 'Descripción detallada de la prenda, tela y calce.',
                        shippingInfo: 'Envíos a toda Argentina.',
                        sizes: ['S', 'M', 'L', 'XL'],
                        images: [
                          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80'
                        ]
                      };
                      setConfig({ ...config, products: [newProd, ...config.products] });
                    }}
                    className="w-full py-3 bg-emerald-500 text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-400 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> AGREGAR NUEVA PRENDA AL DROP
                  </button>

                  <div className="space-y-5">
                    {config.products.map((prod, pIdx) => (
                      <div
                        key={prod.id}
                        className="p-4 border border-white/20 bg-white/5 space-y-3 relative"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-emerald-400 font-bold">
                            PRENDA #{pIdx + 1}
                          </span>
                          <button
                            onClick={() => {
                              const updated = config.products.filter((_, i) => i !== pIdx);
                              setConfig({ ...config, products: updated });
                            }}
                            className="text-xs text-red-400 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Eliminar
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-mono uppercase text-white/60">
                              Nombre
                            </label>
                            <input
                              type="text"
                              value={prod.name}
                              onChange={(e) => {
                                const updated = [...config.products];
                                updated[pIdx] = { ...prod, name: e.target.value };
                                setConfig({ ...config, products: updated });
                              }}
                              className="w-full px-2.5 py-1.5 bg-black/50 border border-white/20 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono uppercase text-white/60">
                              Precio (ARS)
                            </label>
                            <input
                              type="number"
                              value={prod.price}
                              onChange={(e) => {
                                const updated = [...config.products];
                                updated[pIdx] = { ...prod, price: Number(e.target.value) };
                                setConfig({ ...config, products: updated });
                              }}
                              className="w-full px-2.5 py-1.5 bg-black/50 border border-white/20 text-xs font-mono"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-mono uppercase text-white/60">
                              Talles (separados por coma)
                            </label>
                            <input
                              type="text"
                              value={(prod.sizes || []).join(', ')}
                              onChange={(e) => {
                                const updated = [...config.products];
                                updated[pIdx] = {
                                  ...prod,
                                  sizes: e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean)
                                };
                                setConfig({ ...config, products: updated });
                              }}
                              className="w-full px-2.5 py-1.5 bg-black/50 border border-white/20 text-xs font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono uppercase text-white/60">
                              Etiqueta (ej: NEW / LIMITED)
                            </label>
                            <input
                              type="text"
                              value={prod.tag || ''}
                              onChange={(e) => {
                                const updated = [...config.products];
                                updated[pIdx] = { ...prod, tag: e.target.value };
                                setConfig({ ...config, products: updated });
                              }}
                              className="w-full px-2.5 py-1.5 bg-black/50 border border-white/20 text-xs"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono uppercase text-white/60">
                            Descripción de la prenda
                          </label>
                          <textarea
                            rows={2}
                            value={prod.description}
                            onChange={(e) => {
                              const updated = [...config.products];
                              updated[pIdx] = { ...prod, description: e.target.value };
                              setConfig({ ...config, products: updated });
                            }}
                            className="w-full px-2.5 py-1.5 bg-black/50 border border-white/20 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono uppercase text-white/60">
                            Condiciones de Envío (Modal)
                          </label>
                          <input
                            type="text"
                            value={prod.shippingInfo}
                            onChange={(e) => {
                              const updated = [...config.products];
                              updated[pIdx] = { ...prod, shippingInfo: e.target.value };
                              setConfig({ ...config, products: updated });
                            }}
                            className="w-full px-2.5 py-1.5 bg-black/50 border border-white/20 text-xs"
                          />
                        </div>

                        {/* Product Images Gallery Editor */}
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-[10px] font-mono uppercase text-white/60">
                              Fotos de la prenda ({prod.images?.length || 0})
                            </label>
                            <label className="px-2 py-1 bg-white text-black text-[10px] font-bold uppercase cursor-pointer flex items-center gap-1">
                              <Plus className="w-3 h-3" /> Subir Foto
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(e.target.files?.[0], (url) => {
                                    const updated = [...config.products];
                                    updated[pIdx] = {
                                      ...prod,
                                      images: [...(prod.images || []), url]
                                    };
                                    setConfig({ ...config, products: updated });
                                  })
                                }
                              />
                            </label>
                          </div>

                          <div className="space-y-1.5">
                            {(prod.images || []).map((imgUrl, imgIdx) => (
                              <div key={imgIdx} className="flex items-center gap-2">
                                <img
                                  src={imgUrl}
                                  alt=""
                                  className="w-8 h-8 object-cover border border-white/20 shrink-0"
                                />
                                <input
                                  type="text"
                                  value={imgUrl}
                                  onChange={(e) => {
                                    const updated = [...config.products];
                                    const imgs = [...prod.images];
                                    imgs[imgIdx] = e.target.value;
                                    updated[pIdx] = { ...prod, images: imgs };
                                    setConfig({ ...config, products: updated });
                                  }}
                                  className="flex-1 px-2 py-1 bg-black/50 border border-white/20 text-[11px]"
                                />
                                <button
                                  onClick={() => {
                                    const updated = [...config.products];
                                    const imgs = prod.images.filter((_, idx) => idx !== imgIdx);
                                    updated[pIdx] = { ...prod, images: imgs };
                                    setConfig({ ...config, products: updated });
                                  }}
                                  className="p-1 text-red-400 hover:bg-red-500/10 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: LOOKBOOK & SOCIALS */}
              {ceoTab === 'lookbook' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                      Título Sección Modelos
                    </label>
                    <input
                      type="text"
                      value={config.lookbookTitle}
                      onChange={(e) => setConfig({ ...config, lookbookTitle: e.target.value })}
                      className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-mono uppercase text-white/70">
                        Fotos de Modelos del Drop
                      </label>
                      <label className="px-3 py-1.5 bg-white text-black font-bold text-xs uppercase cursor-pointer flex items-center gap-1">
                        <Plus className="w-3.5 h-3.5" /> Agregar Foto
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e.target.files?.[0], (url) =>
                              setConfig({
                                ...config,
                                lookbookImages: [...config.lookbookImages, url]
                              })
                            )
                          }
                        />
                      </label>
                    </div>
                    <div className="space-y-2">
                      {config.lookbookImages.map((img, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <img src={img} alt="" className="w-10 h-12 object-cover shrink-0" />
                          <input
                            type="text"
                            value={img}
                            onChange={(e) => {
                              const updated = [...config.lookbookImages];
                              updated[i] = e.target.value;
                              setConfig({ ...config, lookbookImages: updated });
                            }}
                            className="flex-1 px-2.5 py-1.5 bg-white/5 border border-white/20 text-xs"
                          />
                          <button
                            onClick={() =>
                              setConfig({
                                ...config,
                                lookbookImages: config.lookbookImages.filter((_, idx) => idx !== i)
                              })
                            }
                            className="p-1.5 text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/15 space-y-3">
                    <h4 className="font-black text-xs uppercase">Redes Sociales & Contacto</h4>
                    <div>
                      <label className="block text-[11px] font-mono text-white/70 mb-1">
                        Link Instagram
                      </label>
                      <input
                        type="text"
                        value={config.instagramUrl}
                        onChange={(e) => setConfig({ ...config, instagramUrl: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-white/70 mb-1">
                        Link TikTok
                      </label>
                      <input
                        type="text"
                        value={config.tiktokUrl}
                        onChange={(e) => setConfig({ ...config, tiktokUrl: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-white/70 mb-1">
                        Email de Contacto
                      </label>
                      <input
                        type="text"
                        value={config.contactEmail}
                        onChange={(e) => setConfig({ ...config, contactEmail: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-white/70 mb-1">
                        Texto Pie de Página
                      </label>
                      <input
                        type="text"
                        value={config.footerTagline}
                        onChange={(e) => setConfig({ ...config, footerTagline: e.target.value })}
                        className="w-full px-3 py-2 bg-white/5 border border-white/20 text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: 27-SECOND POPUP */}
              {ceoTab === 'popup' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between p-4 bg-white/5 border border-white/15">
                    <div>
                      <h4 className="font-black uppercase text-xs">
                        Cartel Promocional Emergente
                      </h4>
                      <p className="text-xs text-white/60 mt-0.5">
                        Aparece automáticamente con una X para cerrarlo.
                      </p>
                    </div>
                    <label className="flex items-center gap-2 text-xs font-mono cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.popupEnabled}
                        onChange={(e) =>
                          setConfig({ ...config, popupEnabled: e.target.checked })
                        }
                      />
                      Activo
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                      Segundos hasta que aparece (por defecto: 27)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={config.popupDelaySeconds}
                      onChange={(e) =>
                        setConfig({ ...config, popupDelaySeconds: Number(e.target.value) })
                      }
                      className="w-32 px-3 py-2 bg-white/5 border border-white/20 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                      Imagen del Cartel Promocional (ej. 30% OFF en 10 min)
                    </label>
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        value={config.popupImageUrl}
                        onChange={(e) => setConfig({ ...config, popupImageUrl: e.target.value })}
                        className="flex-1 px-3 py-2 bg-white/5 border border-white/20 text-xs"
                      />
                      <label className="px-3 py-2 bg-white text-black font-bold text-xs uppercase cursor-pointer flex items-center gap-1">
                        <Upload className="w-3.5 h-3.5" /> Subir Foto
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e.target.files?.[0], (url) =>
                              setConfig({ ...config, popupImageUrl: url })
                            )
                          }
                        />
                      </label>
                    </div>

                    {config.popupImageUrl && (
                      <img
                        src={config.popupImageUrl}
                        alt="Vista previa cartel"
                        className="w-48 h-60 object-cover border border-white/20"
                      />
                    )}
                  </div>

                  <button
                    onClick={() => setShowPromoPopup(true)}
                    className="px-4 py-2.5 bg-white/10 hover:bg-white hover:text-black border border-white/25 text-xs font-mono uppercase flex items-center gap-2 transition cursor-pointer"
                  >
                    <Eye className="w-4 h-4" /> PROBAR CARTEL AHORA MISMO
                  </button>
                </div>
              )}

              {/* TAB 6: COLORS & BACKGROUNDS */}
              {ceoTab === 'colors' && (
                <div className="space-y-4">
                  <p className="text-xs text-white/70 font-mono">
                    Personalizá todos los colores y fondos de tu tienda en tiempo real:
                  </p>
                  {[
                    { key: 'bgPrimary', label: 'Fondo Principal de la Página' },
                    { key: 'bgSecondary', label: 'Fondo Secundario (Sección Drop / Footer)' },
                    { key: 'cardBg', label: 'Fondo de Tarjetas de Productos' },
                    { key: 'textPrimary', label: 'Color de Textos Principales' },
                    { key: 'textSecondary', label: 'Color de Textos Secundarios' },
                    { key: 'accent', label: 'Color de Botones y Barra Superior' },
                    { key: 'accentText', label: 'Color de Texto dentro de Botones' }
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between p-3 bg-white/5 border border-white/10"
                    >
                      <span className="text-xs font-mono">{item.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono opacity-70">
                          {config.colors[item.key]}
                        </span>
                        <input
                          type="color"
                          value={config.colors[item.key]}
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              colors: { ...config.colors, [item.key]: e.target.value }
                            })
                          }
                          className="w-9 h-9 bg-transparent border-0 cursor-pointer"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-white/15 bg-zinc-900 flex items-center justify-between">
              <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Cambios guardados automáticamente
              </span>
              <button
                onClick={() => setCeoDrawerOpen(false)}
                className="px-6 py-2.5 bg-white text-black font-black text-xs uppercase tracking-widest cursor-pointer"
              >
                LISTO / VER TIENDA
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
