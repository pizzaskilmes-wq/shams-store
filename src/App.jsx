import React, { useState, useEffect, useRef } from 'react';
import { db, storeConfigDocRef, setDoc, onSnapshot } from './firebase';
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
  RotateCcw,
  Layers
} from 'lucide-react';

const DEFAULT_CONFIG = {
  brandName: 'SHAMS',
  brandSecondLine: 'Nomsen',
  logoUrl: '/images/logo-shams.png',
  whatsappNumber: '5491100000000',
  whatsappIntroText: 'Hola Shams Nomsen! Quiero finalizar mi pedido del nuevo lanzamiento:',
  introEnabled: true,
  introVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-walking-in-the-rain-at-night-4341-large.mp4',
  introButtonText: 'COMENZAR',
  introSubtitle: 'DROP 01 // DO THE KNOWLEDGE',
  marqueeText: 'SHAMS NOMSEN  •  DO THE KNOWLEDGE  •  ENVÍOS A TODA ARGENTINA  •  EDICIÓN LIMITADA  •  ',
  heroVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-urban-fashion-model-posing-in-neon-light-34487-large.mp4',
  heroTag: '[ NUEVO LANZAMIENTO // 2026 ]',
  heroTitle: 'Shams Nomsen',
  heroSubtitle: 'Do The Knowledge',
  collectionTitle: 'Nuevo Lanzamiento',
  collectionSubtitle: '9 REMERAS & 4 GORRAS — EDICIÓN LIMITADA',
  featuredProductId: 'rem-1',
  lookbookVideoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-skateboarder-performing-tricks-at-night-4347-large.mp4',
  lookbookTitle: 'DO THE KNOWLEDGE',
  lookbookImages: [
    '/images/model-01.jpg',
    '/images/model-02.jpg',
    '/images/model-03.jpg',
    '/images/model-04.jpg',
    '/images/model-05.jpg',
    '/images/model-06.jpg',
    '/images/model-07.jpg',
    '/images/model-08.jpg',
    '/images/model-09.jpg'
  ],
  popupEnabled: true,
  popupDelaySeconds: 27,
  popupImageUrl: '/images/model-02.jpg',
  popupFallbackTitle: 'DO THE KNOWLEDGE // DROP 01',
  popupFallbackSubtitle: 'Consultá por combos de Remera + Gorra a juego por WhatsApp.',
  instagramUrl: 'https://instagram.com',
  tiktokUrl: 'https://tiktok.com',
  contactEmail: 'contacto@shamsnomsen.com',
  footerTagline: 'SHAMS NOMSEN — DO THE KNOWLEDGE — TODOS LOS DERECHOS RESERVADOS.',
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
    // =========================================================================
    // 4 REMERAS ENLAZADAS CON LAS 4 GORRAS (SHAMS SPORT PACK)
    // =========================================================================
    {
      id: 'rem-1',
      category: 'remera',
      pairedWithId: 'gorra-1',
      name: 'REMERA SHAMS SPORT — RED',
      price: 45000,
      tag: 'SET + GORRA',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Remera blanca corte box oversize con estampa central Shams Sport en rojo y negro. Hace juego con la Gorra Shams Sport White/Red.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/rem-sport-red.jpg', '/images/model-06.jpg']
    },
    {
      id: 'rem-2',
      category: 'remera',
      pairedWithId: 'gorra-2',
      name: 'REMERA SHAMS SPORT — SKY BLUE',
      price: 45000,
      tag: 'SET + GORRA',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Remera blanca corte box oversize con estampa central Shams Sport en celeste y negro. Hace juego con la Gorra Shams Sport Grey/Black.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/rem-sport-blue.jpg']
    },
    {
      id: 'rem-3',
      category: 'remera',
      pairedWithId: 'gorra-3',
      name: 'REMERA SHAMS SPORT — NAVY & RED',
      price: 45000,
      tag: 'SET + GORRA',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Remera blanca corte box oversize con estampa central Shams Sport en azul marino y rojo. Hace juego con la Gorra Shams Sport White/Navy.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/rem-sport-navyred.jpg', '/images/rem-sport-pair-hang.jpg']
    },
    {
      id: 'rem-4',
      category: 'remera',
      pairedWithId: 'gorra-4',
      name: 'REMERA SHAMS SPORT — BLACKOUT',
      price: 45000,
      tag: 'SET + GORRA',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Remera blanca corte box oversize con estampa central Shams Sport en negro/gris. Hace juego con la Gorra Shams Sport Navy/Grey.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/rem-sport-black.jpg', '/images/model-08.jpg']
    },

    // =========================================================================
    // 4 GORRAS ENLAZADAS CON SUS RESPECTIVAS REMERAS
    // =========================================================================
    {
      id: 'gorra-1',
      category: 'gorra',
      pairedWithId: 'rem-1',
      name: 'GORRA SHAMS SPORT — WHITE / RED',
      price: 35000,
      tag: 'GORRA • SET',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Gorra panelada blanca con visera y detalles en rojo, bordado frontal Shams Sport y detalle trasero SN. Diseño a juego con Remera Shams Sport Red.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/cap-white-red-front.jpg', '/images/cap-white-red-back.jpg', '/images/model-07.jpg']
    },
    {
      id: 'gorra-2',
      category: 'gorra',
      pairedWithId: 'rem-2',
      name: 'GORRA SHAMS SPORT — GREY / BLACK',
      price: 35000,
      tag: 'GORRA • SET',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Gorra panelada gris y negra con vivo blanco y bordado frontal Shams Sport en celeste. Diseño a juego con Remera Shams Sport Sky Blue.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/cap-grey-black.jpg', '/images/model-05.jpg']
    },
    {
      id: 'gorra-3',
      category: 'gorra',
      pairedWithId: 'rem-3',
      name: 'GORRA SHAMS SPORT — WHITE / NAVY',
      price: 35000,
      tag: 'GORRA • SET',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Gorra panelada blanca con vivos rojos y paneles en azul marino, bordado frontal Shams Sport. Diseño a juego con Remera Shams Sport Navy & Red.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/cap-white-navy-front.jpg', '/images/cap-white-navy-side.jpg']
    },
    {
      id: 'gorra-4',
      category: 'gorra',
      pairedWithId: 'rem-4',
      name: 'GORRA SHAMS SPORT — NAVY / GREY',
      price: 35000,
      tag: 'GORRA • SET',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Gorra panelada azul marino y gris con vivo reflectivo y bordado trasero SN. Diseño a juego con Remera Shams Sport Blackout.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/cap-navy-grey.jpg', '/images/model-01.jpg']
    },

    // =========================================================================
    // 5 REMERAS DE DISEÑOS EXCLUSIVOS SHAMS NOMSEN
    // =========================================================================
    {
      id: 'rem-5',
      category: 'remera',
      name: 'REMERA SHAMS GRAFFITI WALL — BLACK',
      price: 48000,
      tag: 'LIMITED',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Remera negra oversize con estampa full color estilo graffiti mural SHAMS NOMSEN en espalda.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/rem-black-graffiti.jpg', '/images/rem-black-graffiti-hang.jpg', '/images/model-02.jpg']
    },
    {
      id: 'rem-6',
      category: 'remera',
      name: 'REMERA THE WORD IS BOND — BLACK',
      price: 46000,
      tag: 'DO THE KNOWLEDGE',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Remera negra oversize con caligrafía blanca "The Word Is Bond • Never Broke • Nomsen".',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/rem-black-wordisbond.jpg', '/images/rem-black-wordisbond-hang.jpg']
    },
    {
      id: 'rem-7',
      category: 'remera',
      name: 'REMERA SHAMS CHROME TAG — BLACK',
      price: 46000,
      tag: 'NEW',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Remera negra oversize con tag central SHAMS estilo cromado en el pecho.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/rem-black-tag.jpg', '/images/rem-tag-pair-hang.jpg']
    },
    {
      id: 'rem-8',
      category: 'remera',
      name: 'REMERA SHAMS HOOPS THROW-UP — WHITE',
      price: 48000,
      tag: 'LIMITED',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Remera blanca oversize con throw-up naranja y violeta SHAMS NOMSEN y balón de basket.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/rem-white-hoops.jpg', '/images/rem-white-hoops-hang.jpg', '/images/model-09.jpg']
    },
    {
      id: 'rem-9',
      category: 'remera',
      name: 'REMERA MONOGRAM SN TOWER — BLACK',
      price: 45000,
      tag: 'SIGNATURE',
      sizeLabel: 'Oversize XL',
      materialLabel: '100% Algodon',
      description: 'Remera negra oversize con monograma arquitectónico SN en el pecho.',
      shippingInfo: 'Envío a toda Argentina vía Correo Argentino / Andreani.',
      sizes: ['Oversize XL'],
      images: ['/images/rem-black-monogram-hang.jpg', '/images/model-03.jpg', '/images/model-04.jpg']
    }
  ]
};

export default function App() {
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('shams_nomsen_config_v2');
      return saved ? { ...DEFAULT_CONFIG, ...JSON.parse(saved) } : DEFAULT_CONFIG;
    } catch {
      return DEFAULT_CONFIG;
    }
  });
  const [syncStatus, setSyncStatus] = useState('conectando');
  const skipNextSnapshotRef = useRef(false);

  const [enteredStore, setEnteredStore] = useState(!config.introEnabled);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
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

  // Escuchar cambios en tiempo real desde Firestore para todos los dispositivos
  useEffect(() => {
    const unsubscribe = onSnapshot(
      storeConfigDocRef,
      (snap) => {
        if (snap.exists()) {
          const remoteData = snap.data();
          skipNextSnapshotRef.current = true;
          setConfig((prev) => ({
            ...DEFAULT_CONFIG,
            ...prev,
            ...remoteData,
            colors: {
              ...DEFAULT_CONFIG.colors,
              ...(prev.colors || {}),
              ...(remoteData.colors || {})
            },
            products: Array.isArray(remoteData.products) && remoteData.products.length > 0
              ? remoteData.products
              : prev.products
          }));
        }
        setSyncStatus('sincronizado');
      },
      (err) => {
        console.warn('Firestore snapshot error:', err);
        setSyncStatus('local');
      }
    );
    return () => unsubscribe();
  }, []);

  // Guardar cambios en localStorage y en Firestore cuando edita el CEO
  useEffect(() => {
    try {
      localStorage.setItem('shams_nomsen_config_v2', JSON.stringify(config));
    } catch (e) {
      console.warn('No se pudo guardar en localStorage:', e);
    }
    if (skipNextSnapshotRef.current) {
      skipNextSnapshotRef.current = false;
      return;
    }
    if (isCeo) {
      setSyncStatus('guardando');
      setDoc(storeConfigDocRef, config, { merge: true })
        .then(() => setSyncStatus('sincronizado'))
        .catch((err) => {
          console.error('Error guardando en Firestore:', err);
          setSyncStatus('error');
        });
    }
  }, [config, isCeo]);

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
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const compressedUrl = canvas.toDataURL('image/jpeg', 0.78);
        callback(compressedUrl);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setActiveImageIdx(0);
  };

  const addToCart = (product) => {
    const chosenSize = product.sizeLabel || 'Oversize XL';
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
          material: product.materialLabel || '100% Algodon',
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
        `${i + 1}. *${item.name}* | Talle: *${item.size}* (${item.material}) | Cant: ${item.qty} — $${(
          item.price * item.qty
        ).toLocaleString('es-AR')}`
    );
    const fullMessage = `${config.whatsappIntroText}

${lines.join(
      '
'
    )}

*TOTAL: $${cartTotal.toLocaleString('es-AR')}*`;
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(fullMessage)}`;
    window.open(url, '_blank');
  };

  const formatPrice = (val) => `$${Number(val || 0).toLocaleString('es-AR')}`;

  const featuredProduct =
    config.products.find((p) => p.id === config.featuredProductId) || config.products[0];

  const pairedProduct = selectedProduct?.pairedWithId
    ? config.products.find((p) => p.id === selectedProduct.pairedWithId)
    : null;

  const { colors } = config;

  // =========================================================================
  // 1. INTRO SCREEN (GAME STYLE) — SHAMS + NOMSEN + LOGO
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
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/65" />

        {/* Scanlines retro game texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 3px)'
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-xl">
          <div className="text-xs tracking-[0.35em] uppercase text-white/80 mb-5 font-mono border border-white/25 px-3 py-1 backdrop-blur-sm">
            {config.introSubtitle}
          </div>

          {config.logoUrl && (
            <img
              src={config.logoUrl}
              alt={`${config.brandName} ${config.brandSecondLine}`}
              className="h-20 md:h-24 object-contain mb-4 drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]"
            />
          )}

          {/* SHAMS arriba y Nomsen abajo con la misma tipografía */}
          <div className="mb-8 drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.88]">
              {config.brandName}
            </h1>
            {config.brandSecondLine && (
              <div className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] mt-1">
                {config.brandSecondLine}
              </div>
            )}
          </div>

          <button
            onClick={handleEnterStore}
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-white text-black font-black tracking-[0.25em] uppercase text-sm md:text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-[0_0_35px_rgba(255,255,255,0.45)] cursor-pointer"
          >
            <Play className="w-4 h-4 fill-black" />
            <span>{config.introButtonText}</span>
          </button>

          <p className="mt-6 text-[11px] font-mono tracking-widest text-white/55 uppercase animate-pulse">
            [ PRESS START — DO THE KNOWLEDGE ]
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
        <div className="flex items-center gap-3.5">
          {config.logoUrl && (
            <img
              src={config.logoUrl}
              alt={config.brandName}
              className="h-9 w-9 object-contain"
            />
          )}
          <span className="text-xl md:text-2xl font-black tracking-tighter uppercase">
            {config.brandName} {config.brandSecondLine}
          </span>
          <span
            style={{ color: colors.textSecondary }}
            className="hidden sm:inline-block text-[11px] font-mono tracking-widest uppercase border-l border-white/15 pl-3.5"
          >
            DO THE KNOWLEDGE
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

      {/* HERO SECTION (VIDEO + SHAMS NOMSEN / DO THE KNOWLEDGE) */}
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
            className="mt-4 text-base md:text-xl font-mono uppercase tracking-[0.25em] max-w-xl"
          >
            {config.heroSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#drop-section"
              style={{ backgroundColor: colors.accent, color: colors.accentText }}
              className="px-7 py-3.5 font-black text-xs uppercase tracking-[0.2em] hover:opacity-90 transition"
            >
              VER NUEVO LANZAMIENTO
            </a>
          </div>
        </div>
      </section>

      {/* NUEVO LANZAMIENTO SECTION (9 REMERAS + 4 GORRAS CON IMÁGENES SIN DEFORMACIÓN) */}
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
              [ TOCÁ CUALQUIER PRENDA PARA VER DETALLES Y SET A JUEGO ]
            </div>
          </div>

          {/* FEATURED LARGE CARD + SMALLER DROP ITEMS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            {/* Large Featured Product Card (Left 5 cols) */}
            {featuredProduct && (
              <div
                onClick={() => openProductModal(featuredProduct)}
                style={{ backgroundColor: colors.cardBg }}
                className="lg:col-span-5 group relative overflow-hidden border border-white/10 cursor-pointer flex flex-col justify-between min-h-[480px]"
              >
                <div className="relative w-full h-full min-h-[480px] bg-black flex items-center justify-center overflow-hidden">
                  <img
                    src={featuredProduct.images?.[0]}
                    alt={featuredProduct.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute top-0 left-0 right-0 z-10 p-5 flex justify-between items-start">
                  <span
                    style={{ backgroundColor: colors.accent, color: colors.accentText }}
                    className="px-2.5 py-1 text-[10px] font-black uppercase tracking-widest"
                  >
                    {featuredProduct.tag || 'DESTACADO'}
                  </span>
                  <span className="bg-black/75 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[10px] font-mono uppercase">
                    VER PRENDA +
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 z-10 p-6">
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                    {featuredProduct.name}
                  </h3>
                  <p className="text-white/75 text-xs font-mono mt-1">
                    {featuredProduct.sizeLabel || 'Oversize XL'} • {featuredProduct.materialLabel || '100% Algodon'}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-white">
                      {formatPrice(featuredProduct.price)}
                    </span>
                    <span
                      style={{ backgroundColor: colors.accent, color: colors.accentText }}
                      className="px-4 py-2 text-xs font-black uppercase tracking-wider"
                    >
                      VER DETALLE
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Right 7 cols: First 6 items */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
              {config.products.slice(0, 6).map((product) => (
                <div
                  key={product.id}
                  onClick={() => openProductModal(product)}
                  style={{ backgroundColor: colors.cardBg }}
                  className="group border border-white/10 overflow-hidden cursor-pointer flex flex-col justify-between hover:border-white/40 transition"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-black/40 flex items-center justify-center">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.tag && (
                      <span className="absolute top-2.5 left-2.5 bg-black/80 backdrop-blur-sm text-white px-2 py-0.5 text-[9px] font-mono uppercase tracking-widest border border-white/15">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-3.5">
                    <h4 className="font-black text-xs uppercase tracking-tight truncate">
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

          {/* Remaining items in full-width clean grid (all 13 items accessible) */}
          {config.products.length > 6 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {config.products.slice(6).map((product) => (
                <div
                  key={product.id}
                  onClick={() => openProductModal(product)}
                  style={{ backgroundColor: colors.cardBg }}
                  className="group border border-white/10 overflow-hidden cursor-pointer flex flex-col justify-between hover:border-white/40 transition"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-black/40 flex items-center justify-center">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.tag && (
                      <span className="absolute top-2 left-2 bg-black/80 backdrop-blur-sm text-white px-1.5 py-0.5 text-[8px] font-mono uppercase tracking-widest border border-white/15">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <h4 className="font-black text-[11px] uppercase tracking-tight truncate">
                      {product.name}
                    </h4>
                    <div className="mt-1 flex items-center justify-between">
                      <span
                        style={{ color: colors.textSecondary }}
                        className="font-mono text-[11px] font-bold"
                      >
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-[9px] font-mono uppercase underline opacity-75">
                        VER
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* LOOKBOOK VIDEO + DO THE KNOWLEDGE MODEL GALLERY SECTION */}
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
                {config.brandName} {config.brandSecondLine} // CAMPAIGN FILM
              </div>
            </div>
          )}

          {/* Models Grid — Exact aspect ratio without distortion */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {config.lookbookImages.map((imgUrl, idx) => (
              <div
                key={idx}
                className="relative aspect-[3/4] overflow-hidden border border-white/10 bg-black/50 group flex items-center justify-center"
              >
                <img
                  src={imgUrl}
                  alt={`Do The Knowledge ${idx + 1}`}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2.5 right-2.5 bg-black/75 px-2 py-0.5 text-[10px] font-mono border border-white/15">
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
              {config.brandName} {config.brandSecondLine}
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
      {/* PRODUCT DETAIL MODAL (OVERSIZE XL + 100% ALGODON + PAIRED ITEM LINK)  */}
      {/* ===================================================================== */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div
            style={{ backgroundColor: colors.bgSecondary, color: colors.textPrimary }}
            className="relative w-full max-w-4xl border border-white/20 shadow-2xl overflow-hidden my-auto"
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 p-2 bg-black/75 text-white hover:bg-white hover:text-black transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left: Multi-Image Gallery without cropping/distortion */}
              <div className="relative bg-black flex flex-col justify-between">
                <div className="relative aspect-[4/5] w-full overflow-hidden flex items-center justify-center bg-black">
                  <img
                    src={selectedProduct.images?.[activeImageIdx] || selectedProduct.images?.[0]}
                    alt={selectedProduct.name}
                    className="w-full h-full object-contain"
                  />
                  {selectedProduct.images?.length > 1 && (
                    <>
                      <button
                        onClick={() =>
                          setActiveImageIdx((prev) =>
                            prev === 0 ? selectedProduct.images.length - 1 : prev - 1
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/70 text-white hover:bg-white hover:text-black transition cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          setActiveImageIdx((prev) =>
                            prev === selectedProduct.images.length - 1 ? 0 : prev + 1
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/70 text-white hover:bg-white hover:text-black transition cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {selectedProduct.images?.length > 1 && (
                  <div className="flex gap-2 p-3 bg-zinc-950 overflow-x-auto">
                    {selectedProduct.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImageIdx(i)}
                        className={`w-14 h-16 shrink-0 border-2 overflow-hidden bg-black cursor-pointer ${
                          activeImageIdx === i ? 'border-white' : 'border-transparent opacity-50'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-contain" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Info, Fixed Specs (Oversize XL & 100% Algodon), Paired Set & Add to Cart */}
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 bg-white/10">
                    {selectedProduct.tag || `${config.brandName} ${config.brandSecondLine}`}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mt-3">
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

                  {/* Fixed Size & Material Badges */}
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="p-3 bg-black/35 border border-white/15">
                      <span className="block text-[10px] font-mono uppercase text-white/60">
                        TALLE ÚNICO
                      </span>
                      <span className="text-sm font-black uppercase tracking-wider mt-0.5 block">
                        {selectedProduct.sizeLabel || 'Oversize XL'}
                      </span>
                    </div>
                    <div className="p-3 bg-black/35 border border-white/15">
                      <span className="block text-[10px] font-mono uppercase text-white/60">
                        MATERIAL
                      </span>
                      <span className="text-sm font-black uppercase tracking-wider mt-0.5 block">
                        {selectedProduct.materialLabel || '100% Algodon'}
                      </span>
                    </div>
                  </div>

                  {/* Paired Matching Item (Remera <-> Gorra) */}
                  {pairedProduct && (
                    <div className="mt-5 p-3 bg-white/5 border border-white/20 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={pairedProduct.images?.[0]}
                          alt={pairedProduct.name}
                          className="w-12 h-14 object-contain bg-black shrink-0 border border-white/10"
                        />
                        <div className="min-w-0">
                          <span className="text-[10px] font-mono uppercase text-emerald-400 flex items-center gap-1">
                            <Layers className="w-3 h-3" /> COMPLETA EL CONJUNTO
                          </span>
                          <p className="text-xs font-black uppercase truncate">
                            {pairedProduct.name}
                          </p>
                          <p className="text-[11px] font-mono opacity-75">
                            {formatPrice(pairedProduct.price)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => openProductModal(pairedProduct)}
                        className="px-3 py-1.5 bg-white/15 hover:bg-white hover:text-black text-[10px] font-mono uppercase font-bold shrink-0 transition cursor-pointer"
                      >
                        VER
                      </button>
                    </div>
                  )}

                  {/* Shipping Conditions */}
                  <div className="mt-5 p-3.5 bg-black/30 border border-white/10 flex items-start gap-3">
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
                  onClick={() => addToCart(selectedProduct)}
                  style={{ backgroundColor: colors.accent, color: colors.accentText }}
                  className="mt-7 w-full py-4 font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer"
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
                  Tu carrito está vacío. Explorá el lanzamiento para sumar prendas.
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
                        className="w-16 h-20 object-contain bg-black shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-black text-xs uppercase truncate">{item.name}</h4>
                        <p className="text-[11px] font-mono opacity-75 mt-0.5">
                          Talle: <strong>{item.size}</strong> • {item.material}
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
            <button
              onClick={() => setShowPromoPopup(false)}
              aria-label="Cerrar promoción"
              className="absolute top-3 right-3 z-20 w-9 h-9 bg-black text-white border border-white/40 hover:bg-white hover:text-black flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {config.popupImageUrl ? (
              <div className="relative bg-black">
                <img
                  src={config.popupImageUrl}
                  alt="Promoción Especial"
                  className="w-full max-h-[75vh] object-contain"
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
            <div className="p-5 border-b border-white/15 flex items-center justify-between bg-zinc-900">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block">
                  SESIÓN ACTIVA: SHAMS NOMSEN (CEO)
                </span>
                <h3 className="text-xl font-black uppercase tracking-tight">
                  EDITOR TOTAL DE LA TIENDA
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (window.confirm('¿Restaurar todos los valores originales?')) {
                      setConfig(DEFAULT_CONFIG);
                    }
                  }}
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

            <div className="flex overflow-x-auto border-b border-white/15 bg-zinc-900/60 px-3 gap-1 shrink-0">
              {[
                { id: 'general', label: 'Marca & WhatsApp', icon: Type },
                { id: 'videos', label: 'Intro & Videos', icon: Video },
                { id: 'products', label: 'Prendas & Precios', icon: ShoppingBag },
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

            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm">
              {/* TAB 1: GENERAL & WHATSAPP */}
              {ceoTab === 'general' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                        Nombre Línea 1 (Intro)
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
                        Nombre Línea 2 (Intro)
                      </label>
                      <input
                        type="text"
                        value={config.brandSecondLine}
                        onChange={(e) =>
                          setConfig({ ...config, brandSecondLine: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-white/5 border border-white/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1">
                      Logo (Subir imagen o pegar URL)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={config.logoUrl}
                        onChange={(e) => setConfig({ ...config, logoUrl: e.target.value })}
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
                      Número de WhatsApp para pedidos
                    </h4>
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-white/70 mb-1">
                        Teléfono (con código país, ej: 5491122334455)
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
                        Texto inicial del mensaje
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                </div>
              )}

              {/* TAB 2: INTRO & VIDEOS */}
              {ceoTab === 'videos' && (
                <div className="space-y-6">
                  <div className="p-4 border border-white/15 bg-white/5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black uppercase text-xs">
                        1. Pantalla Intro (Antes de Comenzar)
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
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={config.introVideoUrl}
                        onChange={(e) => setConfig({ ...config, introVideoUrl: e.target.value })}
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

                  <div className="p-4 border border-white/15 bg-white/5 space-y-3">
                    <h4 className="font-black uppercase text-xs">2. Video Principal Hero</h4>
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
                      3. Video Sección DO THE KNOWLEDGE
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
                        Título Sección Productos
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

                  <div className="space-y-5">
                    {config.products.map((prod, pIdx) => (
                      <div
                        key={prod.id}
                        className="p-4 border border-white/20 bg-white/5 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-emerald-400 font-bold">
                            #{pIdx + 1} — {prod.name}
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
                              Talle
                            </label>
                            <input
                              type="text"
                              value={prod.sizeLabel || 'Oversize XL'}
                              onChange={(e) => {
                                const updated = [...config.products];
                                updated[pIdx] = { ...prod, sizeLabel: e.target.value };
                                setConfig({ ...config, products: updated });
                              }}
                              className="w-full px-2.5 py-1.5 bg-black/50 border border-white/20 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono uppercase text-white/60">
                              Material
                            </label>
                            <input
                              type="text"
                              value={prod.materialLabel || '100% Algodon'}
                              onChange={(e) => {
                                const updated = [...config.products];
                                updated[pIdx] = { ...prod, materialLabel: e.target.value };
                                setConfig({ ...config, products: updated });
                              }}
                              className="w-full px-2.5 py-1.5 bg-black/50 border border-white/20 text-xs"
                            />
                          </div>
                        </div>

                        <div className="pt-2 border-t border-white/10">
                          <label className="block text-[10px] font-mono uppercase text-white/60 mb-2">
                            Fotos de la prenda (Subir desde celu o PC)
                          </label>
                          <div className="flex flex-wrap items-center gap-2">
                            {(prod.images || []).map((imgSrc, imgIdx) => (
                              <div key={imgIdx} className="relative group">
                                <img
                                  src={imgSrc}
                                  alt=""
                                  className="w-14 h-16 object-contain bg-black border border-white/20"
                                />
                                <label className="mt-1 block text-[9px] font-mono uppercase text-center bg-white/15 hover:bg-white hover:text-black px-1.5 py-0.5 cursor-pointer transition">
                                  Cambiar {imgIdx + 1}
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) =>
                                      handleFileUpload(e.target.files?.[0], (url) => {
                                        const updated = [...config.products];
                                        const nextImgs = [...(prod.images || [])];
                                        nextImgs[imgIdx] = url;
                                        updated[pIdx] = { ...prod, images: nextImgs };
                                        setConfig({ ...config, products: updated });
                                      })
                                    }
                                  />
                                </label>
                              </div>
                            ))}
                            <label className="px-3 py-2 bg-emerald-400 text-black font-bold text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1 hover:bg-emerald-300 transition">
                              <Upload className="w-3.5 h-3.5" /> + Foto
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(e.target.files?.[0], (url) => {
                                    const updated = [...config.products];
                                    const nextImgs = [...(prod.images || []), url];
                                    updated[pIdx] = { ...prod, images: nextImgs };
                                    setConfig({ ...config, products: updated });
                                  })
                                }
                              />
                            </label>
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

                  <div className="space-y-3">
                    <h4 className="font-black text-xs uppercase">Fotos de Modelos (Subir desde celu o PC)</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {(config.lookbookImages || []).map((imgUrl, mIdx) => (
                        <div key={mIdx} className="p-2 bg-white/5 border border-white/15 flex flex-col items-center gap-1.5">
                          <img
                            src={imgUrl}
                            alt={`Modelo ${mIdx + 1}`}
                            className="w-full h-24 object-contain bg-black"
                          />
                          <label className="w-full text-center py-1 bg-white text-black font-bold text-[10px] font-mono uppercase cursor-pointer hover:bg-white/85 transition">
                            Subir Foto {mIdx + 1}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e.target.files?.[0], (url) => {
                                  const nextModels = [...(config.lookbookImages || [])];
                                  nextModels[mIdx] = url;
                                  setConfig({ ...config, lookbookImages: nextModels });
                                })
                              }
                            />
                          </label>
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
                  </div>
                </div>
              )}

              {/* TAB 5: 27-SECOND POPUP */}
              {ceoTab === 'popup' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between p-4 bg-white/5 border border-white/15">
                    <div>
                      <h4 className="font-black uppercase text-xs">
                        Cartel Promocional Emergente (27s)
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
                  <button
                    onClick={() => setShowPromoPopup(true)}
                    className="px-4 py-2.5 bg-white/10 hover:bg-white hover:text-black border border-white/25 text-xs font-mono uppercase flex items-center gap-2 transition cursor-pointer"
                  >
                    <Eye className="w-4 h-4" /> PROBAR CARTEL AHORA
                  </button>
                </div>
              )}

              {/* TAB 6: COLORS & BACKGROUNDS */}
              {ceoTab === 'colors' && (
                <div className="space-y-4">
                  {[
                    { key: 'bgPrimary', label: 'Fondo Principal de la Página' },
                    { key: 'bgSecondary', label: 'Fondo Secundario' },
                    { key: 'cardBg', label: 'Fondo de Tarjetas' },
                    { key: 'textPrimary', label: 'Textos Principales' },
                    { key: 'textSecondary', label: 'Textos Secundarios' },
                    { key: 'accent', label: 'Botones y Barra Superior' },
                    { key: 'accentText', label: 'Texto dentro de Botones' }
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between p-3 bg-white/5 border border-white/10"
                    >
                      <span className="text-xs font-mono">{item.label}</span>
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
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/15 bg-zinc-900 flex items-center justify-between">
              <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                <Check className="w-4 h-4" />{' '}
                {syncStatus === 'guardando'
                  ? 'Guardando en la nube (Firestore)...'
                  : syncStatus === 'error'
                  ? 'Revisá reglas de Firestore en Firebase'
                  : 'Nube activa — visible en todos los dispositivos'}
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
