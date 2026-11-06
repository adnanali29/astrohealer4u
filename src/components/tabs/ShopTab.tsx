'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { SubCrystalProduct, ShopCategory } from '@/lib/data';
import FadedAstrologyBg from '@/components/FadedAstrologyBg';

const GRAM_OPTIONS = [
  { value: '30', label: '30 grams — ₹150' },
  { value: '50', label: '50 grams — ₹250' },
  { value: '100', label: '100 grams — ₹500' },
  { value: '250', label: '250 grams — ₹1,250' },
  { value: '500', label: '500 grams — ₹2,500' },
  { value: '1000', label: '1000 grams — ₹5,000' },
  { value: '2000', label: '2000 grams — ₹10,000' },
];

interface OrderForm {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  weight: string;
  sizeIndex: string;
  gotraOrRashi: string;
  devoteeName: string;
  beadSize: '8mm' | '10mm';
}

// Vedic Metadata Helper for any product or category
function getVedicMetadata(id: string, name: string) {
  const lower = (id + ' ' + name).toLowerCase();
  if (lower.includes('pyrite') || lower.includes('dhan')) {
    return {
      planet: 'Sun & Mars (Surya & Mangal)',
      rashi: 'Leo, Aries, Sagittarius',
      chakra: 'Solar Plexus (Manipura)',
      mantra: 'Om Shreem Maha Lakshmayei Namah / Om Suryaya Namah',
      bestDay: 'Sunday / Tuesday Morning',
      element: 'Fire & Earth',
      intent: 'wealth',
      originalPriceMultiplier: 1.6,
      reviewsCount: 342,
      rating: 4.9,
    };
  }
  if (lower.includes('citrine')) {
    return {
      planet: 'Jupiter (Brihaspati)',
      rashi: 'Sagittarius, Pisces, Gemini',
      chakra: 'Solar Plexus & Sacral',
      mantra: 'Om Gram Greem Groum Sah Gurave Namah',
      bestDay: 'Thursday Morning after bath',
      element: 'Fire',
      intent: 'wealth',
      originalPriceMultiplier: 1.55,
      reviewsCount: 284,
      rating: 4.95,
    };
  }
  if (lower.includes('aventurine')) {
    return {
      planet: 'Mercury (Budha)',
      rashi: 'Virgo, Taurus, Gemini',
      chakra: 'Heart (Anahata)',
      mantra: 'Om Bum Budhaya Namah',
      bestDay: 'Wednesday Morning',
      element: 'Earth',
      intent: 'wealth',
      originalPriceMultiplier: 1.5,
      reviewsCount: 198,
      rating: 4.88,
    };
  }
  if (lower.includes('rudraksha')) {
    return {
      planet: 'All Navagrahas (Lord Shiva Blessing)',
      rashi: 'All 12 Zodiac Signs',
      chakra: 'Crown (Sahasrara) & Third Eye (Ajna)',
      mantra: 'Om Namah Shivaya / 108 Maha Mrityunjaya Chants',
      bestDay: 'Sawan Monday / Any Auspicious Monday',
      element: 'Ether / Akasha',
      intent: 'shiva',
      originalPriceMultiplier: 1.7,
      reviewsCount: 512,
      rating: 5.0,
    };
  }
  if (lower.includes('rose') || lower.includes('love') || lower.includes('inner-peace')) {
    return {
      planet: 'Venus (Shukra)',
      rashi: 'Taurus, Libra, Cancer',
      chakra: 'Heart (Anahata)',
      mantra: 'Om Shum Shukraya Namah / Om Kleem Kamadevaya Namah',
      bestDay: 'Friday Morning',
      element: 'Water',
      intent: 'love',
      originalPriceMultiplier: 1.5,
      reviewsCount: 226,
      rating: 4.92,
    };
  }
  if (lower.includes('anxiety') || lower.includes('howlite') || lower.includes('amethyst')) {
    return {
      planet: 'Moon & Saturn (Chandra & Shani)',
      rashi: 'Cancer, Aquarius, Pisces',
      chakra: 'Third Eye & Crown',
      mantra: 'Om Shram Shreem Shroum Sah Chandramase Namah',
      bestDay: 'Monday Night / Saturday Evening',
      element: 'Water & Air',
      intent: 'peace',
      originalPriceMultiplier: 1.6,
      reviewsCount: 310,
      rating: 4.9,
    };
  }
  if (lower.includes('buri') || lower.includes('obsidian') || lower.includes('tourmaline')) {
    return {
      planet: 'Saturn & Rahu (Shani & Rahu)',
      rashi: 'Scorpio, Capricorn, Sagittarius',
      chakra: 'Root (Muladhara)',
      mantra: 'Om Raam Rahave Namah / Om Hanumate Namah',
      bestDay: 'Tuesday / Saturday Dusk',
      element: 'Earth & Fire',
      intent: 'protection',
      originalPriceMultiplier: 1.65,
      reviewsCount: 420,
      rating: 4.96,
    };
  }
  if (lower.includes('job') || lower.includes('career') || lower.includes('tiger') || lower.includes('confidence')) {
    return {
      planet: 'Sun & Mars (Surya & Mangal)',
      rashi: 'Aries, Leo, Scorpio',
      chakra: 'Solar Plexus & Throat',
      mantra: 'Om Hram Hreem Hroum Sah Suryaya Namah',
      bestDay: 'Sunday / Tuesday Morning',
      element: 'Fire',
      intent: 'career',
      originalPriceMultiplier: 1.55,
      reviewsCount: 275,
      rating: 4.91,
    };
  }
  if (lower.includes('health') || lower.includes('jade') || lower.includes('clear-quartz')) {
    return {
      planet: 'Sun & Mercury',
      rashi: 'All Zodiac Signs (Master Healer)',
      chakra: 'Heart & Crown',
      mantra: 'Om Som Somaya Namah / Om Hreem Namah',
      bestDay: 'Monday / Thursday Morning',
      element: 'Universal',
      intent: 'health',
      originalPriceMultiplier: 1.5,
      reviewsCount: 260,
      rating: 4.93,
    };
  }
  if (lower.includes('rakhi')) {
    return {
      planet: 'Moon & Mars (Sacred Sibling Bond)',
      rashi: 'All Zodiac Signs',
      chakra: 'Anahata & Sahasrara',
      mantra: 'Yena Baddho Bali Raja Danavendro Mahabalah',
      bestDay: 'Shravana Purnima / Auspicious Morning',
      element: 'Sacred Thread',
      intent: 'rakhi',
      originalPriceMultiplier: 1.45,
      reviewsCount: 180,
      rating: 4.97,
    };
  }
  if (lower.includes('hanging')) {
    return {
      planet: 'Vastu Purusha & All Directions',
      rashi: 'All Homes & Workspaces',
      chakra: 'Spatial Aura Cleansing',
      mantra: 'Om Vastu Purushaya Namah',
      bestDay: 'Any Morning at Main Door/Temple',
      element: 'Vastu Space',
      intent: 'decor',
      originalPriceMultiplier: 1.5,
      reviewsCount: 145,
      rating: 4.89,
    };
  }
  return {
    planet: 'Auspicious Planetary Alignment',
    rashi: 'All 12 Zodiac Signs',
    chakra: 'Universal Auric Harmony',
    mantra: 'Om Gam Ganapataye Namah',
    bestDay: 'Auspicious Morning after Bath',
    element: 'Cosmic Prana',
    intent: 'all',
    originalPriceMultiplier: 1.5,
    reviewsCount: 165,
    rating: 4.9,
  };
}

const INTENT_FILTERS = [
  { id: 'all', label: 'All Elements', icon: '✨' },
  { id: 'wealth', label: 'Wealth & Prosperity', icon: '💰' },
  { id: 'protection', label: 'Evil Eye / Nazar Shield', icon: '🧿' },
  { id: 'love', label: 'Love & Harmony', icon: '💖' },
  { id: 'career', label: 'Career & Desired Job', icon: '💼' },
  { id: 'peace', label: 'Mental Calm & Sleep', icon: '🧘' },
  { id: 'health', label: 'Health & Vitality', icon: '🌿' },
  { id: 'shiva', label: 'Shiva Rudraksha', icon: '🔱' },
  { id: 'rakhi', label: 'Sacred Rakhis', icon: '🧵' },
  { id: 'decor', label: 'Vastu Hangings', icon: '🏠' },
];

export default function ShopTab() {
  const { playTone, wishlist, toggleWishlist, contactPhone, shopCategories, shopSubProducts, addToCart } = useApp();

  const isSingle = (cat: ShopCategory) => !!(cat.isSingleProduct || cat.id.endsWith('-bracelet'));

  // View state: 0 = Main Catalog, 1 = Sub-products grid for a category, 2 = Single Product Detail Page
  const [viewState, setViewState] = useState<0 | 1 | 2>(0);
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<SubCrystalProduct | null>(null);

  // Active filters and search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIntent, setSelectedIntent] = useState('all');
  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'bracelets' | 'crystals' | 'rudraksha' | 'sacred'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');

  // Hero Banner Slide Index (Astrotalk Store Image 2 Style)
  const [heroSlide, setHeroSlide] = useState(0);

  // Product detail view state
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [detailQty, setDetailQty] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<'benefits' | 'astrology' | 'howToWear' | 'packaging'>('benefits');
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  // Order form
  const [form, setForm] = useState<OrderForm>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    weight: '30',
    sizeIndex: '0',
    gotraOrRashi: '',
    devoteeName: '',
    beadSize: '8mm',
  });

  const rawNum = contactPhone.replace(/\D/g, '');
  const waNum = rawNum.length === 10 ? `91${rawNum}` : rawNum;

  // Track scroll position for sticky buy bar on product detail page
  useEffect(() => {
    if (viewState !== 2) {
      setShowStickyBar(false);
      return;
    }
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 480);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [viewState]);

  // Handlers
  const handleOpenProduct = (product: SubCrystalProduct) => {
    playTone(587.33, 'triangle', 0.18);
    setSelectedProduct(product);
    setActiveImageIndex(0);
    setDetailQty(1);
    setForm(prev => ({
      ...prev,
      weight: '30',
      sizeIndex: '0',
      beadSize: '8mm',
    }));
    setViewState(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: ShopCategory) => {
    if (isSingle(category)) {
      const prod = shopSubProducts.find(p => p.categoryId === category.id);
      if (prod) {
        handleOpenProduct(prod);
        return;
      }
    }
    playTone(523.25, 'triangle', 0.15);
    setSelectedCategory(category);
    setViewState(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = () => {
    playTone(392.00, 'sine', 0.1);
    setViewState(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCategory = () => {
    playTone(329.63, 'sine', 0.08);
    if (selectedCategory) {
      setViewState(1);
    } else {
      setViewState(0);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onFieldChange = (key: keyof OrderForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [key]: e.target.value }));
  };

  // Pricing Helpers for Product Detail
  const getUnitPriceAndLabel = (): { price: number; originalPrice: number; label: string } => {
    if (!selectedProduct) return { price: 0, originalPrice: 0, label: '' };

    const meta = getVedicMetadata(selectedProduct.id, selectedProduct.name);

    if (selectedProduct.pricingType === 'per-gram') {
      const grams = parseInt(form.weight) || 30;
      const price = grams * selectedProduct.basePrice;
      const originalPrice = Math.round(price * meta.originalPriceMultiplier);
      return { price, originalPrice, label: `${grams}g Raw Specimen` };
    }

    if (selectedProduct.pricingType === 'size-based' && selectedProduct.sizes) {
      const idx = parseInt(form.sizeIndex) || 0;
      const sz = selectedProduct.sizes[idx] || selectedProduct.sizes[0];
      const price = sz.price;
      const originalPrice = Math.round(price * meta.originalPriceMultiplier);
      return { price, originalPrice, label: sz.label };
    }

    const price = selectedProduct.basePrice;
    const originalPrice = selectedProduct.originalPrice || Math.round(price * meta.originalPriceMultiplier);
    const beadLabel = form.beadSize ? ` (${form.beadSize} Beads)` : '';
    return { price, originalPrice, label: `Consecrated Specimen${beadLabel}` };
  };

  const { price: unitPrice, originalPrice: unitOriginalPrice, label: variantLabel } = getUnitPriceAndLabel();
  const totalPrice = unitPrice * detailQty;
  const totalOriginalPrice = unitOriginalPrice * detailQty;
  const discountPercent = unitOriginalPrice > unitPrice ? Math.round(((unitOriginalPrice - unitPrice) / unitOriginalPrice) * 100) : 40;

  // Clean Image list for gallery (No watermark/banners over image)
  const productImages = useMemo(() => {
    if (!selectedProduct) return [];
    const list: string[] = [];
    if (selectedProduct.image) list.push(selectedProduct.image);
    if (selectedProduct.detailImage && selectedProduct.detailImage !== selectedProduct.image) {
      list.push(selectedProduct.detailImage);
    }
    return list;
  }, [selectedProduct]);

  // Submit WhatsApp Order
  const handleSubmitOrder = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedProduct) return;

    const meta = getVedicMetadata(selectedProduct.id, selectedProduct.name);

    const msg =
`🙏 *Sacred Order Request — Astrohealer4U*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💎 *Product:* ${selectedProduct.name}
✨ *Specification:* ${variantLabel}
📦 *Quantity:* ${detailQty}
💰 *Total Price:* ₹${totalPrice.toLocaleString('en-IN')} (MRP: ~₹${totalOriginalPrice.toLocaleString('en-IN')}~)
🏷️ *Special Muhurat Discount:* ${discountPercent}% OFF + FREE Insured Express Shipping
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🕉️ *VEDIC CONSECRATION DETAILS*
👤 *Devotee Name:* ${form.devoteeName || form.fullName || 'Beloved Seeker'}
🪐 *Gotra / Zodiac Rashi:* ${form.gotraOrRashi || meta.rashi}
🔮 *Mantra Chanted:* ${meta.mantra}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 *SHIPPING & CONTACT DETAILS*
👤 *Recipient Name:* ${form.fullName || 'Devotee'}
📞 *Phone Number:* ${form.phone || 'Provided via WhatsApp'}
📧 *Email:* ${form.email || '—'}
🏠 *Shipping Address:* ${form.address || 'Shared in Chat'}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Please confirm my sacred energized order and share payment details. Thank you! 🙏`;

    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // Direct 1-Click WhatsApp for Grid Cards
  const handleDirectWhatsAppBuy = (name: string, price: number, catId: string) => {
    playTone(523.25, 'sine', 0.15);
    const meta = getVedicMetadata(catId, name);
    const origPrice = Math.round(price * meta.originalPriceMultiplier);

    const msg =
`🙏 *Instant Order Enquiry — Astrohealer4U*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💎 *Sacred Item:* ${name}
💰 *Special Price:* ₹${price.toLocaleString('en-IN')} (MRP: ~₹${origPrice.toLocaleString('en-IN')}~)
🚚 *Shipping:* FREE Express Insured Delivery Across India
🕉️ *Ritual:* Includes Free Vedic Consecration with 108 Mantras
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Hello! I want to order this energized sacred piece. Please share payment details and guide me on the next steps. Thank you! 🙏`;

    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // Add to cart from detail
  const handleDetailAddToCart = () => {
    if (!selectedProduct) return;
    addToCart({
      id: `${selectedProduct.id}-${variantLabel}`,
      name: `${selectedProduct.name} (${variantLabel})`,
      price: unitPrice,
      category: selectedProduct.categoryId,
      image: selectedProduct.image,
      desc: selectedProduct.desc,
      label: selectedProduct.label,
    }, detailQty);
  };

  // Filtered & Sorted Categories
  const displayedCategories = useMemo(() => {
    let result = [...shopCategories];

    if (selectedIntent !== 'all') {
      result = result.filter(cat => {
        const meta = getVedicMetadata(cat.id, cat.name);
        return meta.intent === selectedIntent || cat.desc.toLowerCase().includes(selectedIntent);
      });
    }

    if (activeTabFilter === 'bracelets') {
      result = result.filter(cat => isSingle(cat) || cat.id.includes('bracelet'));
    } else if (activeTabFilter === 'crystals') {
      result = result.filter(cat => !isSingle(cat) && !cat.id.includes('rudraksha') && !cat.id.includes('rakhi') && !cat.id.includes('hanging'));
    } else if (activeTabFilter === 'rudraksha') {
      result = result.filter(cat => cat.id.includes('rudraksha'));
    } else if (activeTabFilter === 'sacred') {
      result = result.filter(cat => cat.id.includes('rakhi') || cat.id.includes('hanging'));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(cat =>
        cat.name.toLowerCase().includes(q) ||
        cat.tagline.toLowerCase().includes(q) ||
        cat.desc.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => (isSingle(a) ? 1499 : 500) - (isSingle(b) ? 1499 : 500));
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => (isSingle(b) ? 1499 : 500) - (isSingle(a) ? 1499 : 500));
    }

    return result;
  }, [shopCategories, selectedIntent, activeTabFilter, searchQuery, sortBy]);

  // Reference Image 2 Benchmark Banners Config: Full-bleed single image banners
  const HERO_BANNERS = useMemo(() => [
    {
      headline: 'NEW ARRIVAL',
      subhead: 'Divine Idols & Sacred Relics',
      tagline: 'Bring Home Faith, Peace & Positivity',
      title: 'Divine Idols Collection',
      cta: 'SHOP NOW',
      targetCategoryId: 'dhan-yog-bracelet',
      image: 'https://images.unsplash.com/photo-1608755728617-aefab37d2edd?auto=format&fit=crop&q=80&w=1600',
    },
    {
      headline: 'WEAR YOUR ZODIAC',
      subhead: 'Consecrated Crystal Bracelets',
      tagline: 'Discover the Crystals Aligned With Your Birth Number & Lagna',
      title: 'Zodiac Bracelets Collection',
      cta: 'SHOP NOW',
      targetCategoryId: 'dhan-yog-bracelet',
      image: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&q=80&w=1600',
    },
    {
      headline: 'SACRED WEALTH',
      subhead: 'Natural Pyrite & Citrine Clusters',
      tagline: 'Attract Financial Abundance with 100% Untreated Minerals',
      title: 'Pyrite & Citrine Harmony',
      cta: 'SHOP NOW',
      targetCategoryId: 'pyrite',
      image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&q=80&w=1600',
    },
  ], []);

  const activeBanner = HERO_BANNERS[heroSlide] || HERO_BANNERS[0];

  const handleHeroBannerClick = () => {
    playTone(523.25, 'sine', 0.15);
    const cat = shopCategories.find(c => c.id === activeBanner.targetCategoryId);
    if (cat) {
      handleCategoryClick(cat);
    }
  };

  return (
    <div className="w-full">

      {/* ═══════════════════════════════════════════════════════════════════════
          PAGE BODY (WARM CELESTIAL BEIGE / LIGHT LUXURY E-COMMERCE)
          NO HERO ON SUB-PRODUCT OR SINGLE PRODUCT DETAIL PAGES
         ═══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FAF9F5] text-stone-900 py-4 md:py-6 px-4 min-h-[70vh]">
        <div className="max-w-7xl mx-auto space-y-6">

          {/* ── STATE 0: MAIN CATALOG ──────────────────────────────────────── */}
          {viewState === 0 && (
            <div className="space-y-6">

              {/* ── ASTROTALK STORE BENCHMARK: ONE SINGLE IMAGE BANNER (NO SUB-CARD) ── */}
              <div
                onClick={handleHeroBannerClick}
                className="w-full rounded-3xl overflow-hidden shadow-xl border-2 border-amber-400/50 relative cursor-pointer group min-h-[230px] sm:min-h-[280px] md:min-h-[320px] flex items-center bg-stone-950"
              >
                {/* Full-bleed background image with subtle zoom */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={activeBanner.image}
                    alt={activeBanner.title}
                    className="w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Deep gradient overlay on the left for crisp text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0C0A18] via-[#0C0A18]/85 md:via-[#0C0A18]/75 to-transparent" />
                  {/* Top festive fairy lights / golden border accent */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-rose-400 to-amber-300 opacity-80" />
                </div>

                {/* Text Content Directly Overlaid on Banner (No Sub-Cards!) */}
                <div className="relative z-10 p-6 sm:p-10 md:p-14 max-w-xl space-y-2 sm:space-y-3 text-left">
                  {/* White Tall Headline (matching "NEW ARRIVAL" in Reference Image 2) */}
                  <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black text-white tracking-tight uppercase leading-none drop-shadow-md">
                    {activeBanner.headline}
                  </h1>

                  {/* Golden Subheadline (matching "Divine Idols Collection" in Reference Image 2) */}
                  <p className="text-base sm:text-xl md:text-2xl font-serif font-bold text-[#F5A623] tracking-wide">
                    {activeBanner.subhead}
                  </p>

                  {/* Tagline (matching "Bring Home Faith, Peace & Positivity" in Reference Image 2) */}
                  <p className="text-xs sm:text-sm text-stone-200 font-light max-w-md leading-relaxed drop-shadow">
                    {activeBanner.tagline}
                  </p>

                  {/* Bright Yellow Pill Button (matching yellow "SHOP NOW" in Reference Image 2) */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleHeroBannerClick();
                      }}
                      className="px-8 py-3 bg-[#FFB703] hover:bg-[#FFAA00] text-stone-950 text-xs sm:text-sm font-black uppercase tracking-wider rounded-full transition-all shadow-xl hover:scale-105 active:scale-95 inline-flex items-center gap-2"
                    >
                      <span>{activeBanner.cta}</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>

                {/* Bottom Dots Indicator (matching Reference Image 2) */}
                <div className="absolute bottom-4 left-6 sm:left-10 flex items-center gap-2 z-10">
                  {HERO_BANNERS.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setHeroSlide(idx);
                      }}
                      className={`h-2 rounded-full transition-all ${
                        heroSlide === idx ? 'w-6 bg-[#FFB703] shadow' : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                      title={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Bottom Right Arrow Controls (matching Reference Image 2) */}
                <div className="absolute bottom-4 right-6 sm:right-10 flex items-center gap-2 z-10">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setHeroSlide((heroSlide - 1 + HERO_BANNERS.length) % HERO_BANNERS.length);
                    }}
                    className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center text-xs shadow border border-white/20 backdrop-blur-sm transition-all"
                    title="Previous"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setHeroSlide((heroSlide + 1) % HERO_BANNERS.length);
                    }}
                    className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center text-xs shadow border border-white/20 backdrop-blur-sm transition-all"
                    title="Next"
                  >
                    ›
                  </button>
                </div>
              </div>

              {/* ── INTENTION FILTER PILLS (LIGHT BEIGE CHIPS) ─────────────── */}
              <div className="space-y-2 pt-1">
                <span className="text-xs uppercase tracking-widest text-stone-600 font-bold block">
                  ✦ Filter by Life Intention & Vedic Remedy:
                </span>
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {INTENT_FILTERS.map(intent => (
                    <button
                      key={intent.id}
                      onClick={() => {
                        playTone(440, 'sine', 0.08);
                        setSelectedIntent(intent.id);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 border ${
                        selectedIntent === intent.id
                          ? 'bg-amber-400 text-stone-950 font-bold border-amber-400 shadow-sm scale-102'
                          : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:text-stone-900 shadow-sm'
                      }`}
                    >
                      <span>{intent.icon}</span>
                      <span>{intent.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              {/* Category Tabs & Sorter */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
                <div className="flex items-center gap-2 overflow-x-auto">
                  {[
                    { id: 'all', label: `All Collections (${shopCategories.length})` },
                    { id: 'bracelets', label: 'Healing Bracelets' },
                    { id: 'crystals', label: 'Raw & Tumbled Stones' },
                    { id: 'rudraksha', label: 'Shiva Rudraksha' },
                    { id: 'sacred', label: 'Rakhis & Hangings' },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        playTone(493.88, 'sine', 0.08);
                        setActiveTabFilter(tab.id as any);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                        activeTabFilter === tab.id
                          ? 'bg-stone-900 text-white shadow-sm'
                          : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto text-xs text-stone-500">
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value as any)}
                    className="bg-white border border-stone-300 rounded-xl px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-600"
                  >
                    <option value="featured">Featured / Best Sellers</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {displayedCategories.map(category => {
                  const meta = getVedicMetadata(category.id, category.name);
                  const isSingleCat = isSingle(category);
                  const subCount = shopSubProducts.filter(p => p.categoryId === category.id).length;
                  const displayPrice = isSingleCat ? 1499 : 150;
                  const originalPrice = Math.round(displayPrice * meta.originalPriceMultiplier);
                  const targetSub = isSingleCat ? shopSubProducts.find(p => p.categoryId === category.id) : null;
                  const targetId = targetSub ? targetSub.id : category.id;
                  const isWishlisted = wishlist.includes(targetId);

                  return (
                    <div
                      key={category.id}
                      className="bg-white rounded-3xl border border-stone-200/90 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                    >
                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 pointer-events-none">
                        <span className="bg-stone-900 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow">
                          {isSingleCat ? '✦ ENERGIZED BRACELET' : '✦ BLESSED MINERAL'}
                        </span>
                        <span className="bg-rose-600 text-white text-[8px] font-bold px-2 py-0.5 rounded-full shadow w-fit">
                          40% OFF
                        </span>
                      </div>

                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(targetId)}
                        className={`absolute top-3 right-3 z-10 p-2 rounded-full border shadow-sm transition-transform duration-200 active:scale-75 ${
                          isWishlisted
                            ? 'bg-rose-50 text-rose-500 border-rose-200'
                            : 'bg-white/90 text-stone-400 border-stone-200 hover:text-rose-500 hover:bg-white'
                        }`}
                        title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                      >
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </button>

                      <div>
                        {/* Clean Product Image (No ugly overlays) */}
                        <div
                          onClick={() => handleCategoryClick(category)}
                          className="w-full aspect-square bg-stone-50 flex items-center justify-center relative overflow-hidden border-b border-stone-100 cursor-pointer"
                        >
                          {category.image.startsWith('http') || category.image.startsWith('/') ? (
                            <img
                              src={category.image}
                              alt={category.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <span className="text-6xl">{category.image}</span>
                          )}
                        </div>

                        {/* Card Details */}
                        <div className="p-4 space-y-2">
                          <span className="text-[9px] uppercase font-bold tracking-widest text-purple-800 block">
                            {category.tagline}
                          </span>
                          <h3
                            onClick={() => handleCategoryClick(category)}
                            className="text-base font-serif font-bold text-stone-900 leading-snug hover:text-purple-800 cursor-pointer transition-colors"
                          >
                            {category.name}
                          </h3>

                          <div className="flex items-center gap-1.5 text-xs text-amber-500">
                            <span>★★★★★</span>
                            <span className="text-[10px] text-stone-500 font-bold font-sans">
                              {meta.rating} ({meta.reviewsCount})
                            </span>
                          </div>

                          <p className="text-stone-500 font-light text-[11px] leading-relaxed line-clamp-2">
                            {category.desc}
                          </p>

                          {/* Pricing */}
                          <div className="pt-2 flex items-baseline justify-between border-t border-stone-100">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-base font-black text-stone-900 font-sans">
                                {isSingleCat ? `₹${displayPrice.toLocaleString('en-IN')}` : `From ₹${displayPrice}`}
                              </span>
                              <span className="text-[11px] text-stone-400 line-through font-mono">
                                ₹{originalPrice.toLocaleString('en-IN')}
                              </span>
                            </div>
                            <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                              Save 40%
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Card Action Buttons */}
                      <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleCategoryClick(category)}
                          className="py-2.5 bg-stone-900 hover:bg-purple-900 text-white text-[10px] font-bold tracking-widest uppercase rounded-xl transition-all shadow-sm text-center"
                        >
                          {isSingleCat ? 'Personalize' : `Explore (${subCount || 'All'})`}
                        </button>
                        <button
                          onClick={() => handleDirectWhatsAppBuy(category.name, displayPrice, category.id)}
                          className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold tracking-widest uppercase rounded-xl transition-all shadow-sm text-center"
                        >
                          Buy Now →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}


          {/* ── STATE 1: SUB-PRODUCTS GRID (NO HERO SECTION) ───────────────── */}
          {viewState === 1 && selectedCategory && (
            <div className="space-y-8 animate-fade-in-up">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-500 font-light mb-1">
                    <button onClick={handleBackToCatalog} className="hover:text-purple-700">
                      Celestial Shop
                    </button>
                    <span>›</span>
                    <span className="text-stone-900 font-medium">{selectedCategory.name}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                    {selectedCategory.name}
                  </h2>
                  <p className="text-stone-600 text-xs sm:text-sm font-light max-w-2xl mt-1">
                    {selectedCategory.desc}
                  </p>
                </div>

                <button
                  onClick={handleBackToCatalog}
                  className="self-start sm:self-center px-4 py-2 bg-white border border-stone-300 text-stone-800 text-xs font-bold uppercase rounded-xl hover:bg-stone-50 shadow-sm"
                >
                  ← Back to All Collections
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {shopSubProducts
                  .filter(p => p.categoryId === selectedCategory.id)
                  .map(product => {
                    const meta = getVedicMetadata(product.id, product.name);
                    const originalPrice = product.originalPrice || Math.round(product.basePrice * meta.originalPriceMultiplier);

                    return (
                      <div
                        key={product.id}
                        className="bg-white rounded-3xl border border-stone-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
                      >
                        <div>
                          <div
                            onClick={() => handleOpenProduct(product)}
                            className="w-full aspect-square bg-stone-50 flex items-center justify-center relative overflow-hidden border-b border-stone-100 cursor-pointer"
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute top-3 left-3 bg-stone-900 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                              {product.label}
                            </span>
                          </div>

                          <div className="p-4 space-y-2">
                            <h3
                              onClick={() => handleOpenProduct(product)}
                              className="text-base font-serif font-bold text-stone-900 hover:text-purple-800 cursor-pointer leading-snug"
                            >
                              {product.name}
                            </h3>

                            <p className="text-stone-500 font-light text-[11px] line-clamp-2">
                              {product.desc}
                            </p>

                            <div className="pt-2 flex items-baseline justify-between border-t border-stone-100">
                              <span className="text-base font-black text-stone-900 font-sans">
                                {product.pricingType === 'per-gram'
                                  ? `₹${product.basePrice}/gm (₹150 Min)`
                                  : `₹${product.basePrice.toLocaleString('en-IN')}`}
                              </span>
                              <span className="text-[11px] text-stone-400 line-through">
                                ₹{originalPrice.toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                          <button
                            onClick={() => handleOpenProduct(product)}
                            className="py-2.5 bg-stone-900 hover:bg-purple-900 text-white text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all text-center"
                          >
                            View Details →
                          </button>
                          <button
                            onClick={() => handleDirectWhatsAppBuy(product.name, product.basePrice, product.categoryId)}
                            className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all text-center"
                          >
                            WhatsApp
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}


          {/* ── STATE 2: PRODUCT DETAIL PAGE (NO HERO - HIGH CONVERSION DESIGN) ── */}
          {viewState === 2 && selectedProduct && (() => {
            const meta = getVedicMetadata(selectedProduct.id, selectedProduct.name);

            return (
              <div className="space-y-6 sm:space-y-8 pb-32 animate-fade-in-up">

                {/* Breadcrumbs Navigation */}
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <div className="flex items-center gap-2 text-xs text-stone-500 font-light flex-wrap">
                    <button onClick={handleBackToCatalog} className="hover:text-purple-700">
                      Home
                    </button>
                    <span>›</span>
                    <button onClick={handleBackToCatalog} className="hover:text-purple-700">
                      Celestial Shop
                    </button>
                    <span>›</span>
                    <span className="text-stone-900 font-semibold">{selectedProduct.name}</span>
                  </div>

                  <button
                    onClick={handleBackToCategory}
                    className="px-3.5 py-1.5 bg-white hover:bg-stone-100 text-stone-700 text-xs font-bold rounded-xl border border-stone-300 shadow-sm"
                  >
                    ← Back to Catalog
                  </button>
                </div>

                {/* 2-Column Product Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">

                  {/* ── LEFT COLUMN: Gallery & Guarantees (100% CLEAN IMAGE) ── */}
                  <div className="lg:col-span-6 space-y-4">
                    {/* Clean Main Image */}
                    <div className="w-full aspect-square bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xl relative group">
                      <img
                        src={productImages[activeImageIndex] || selectedProduct.image}
                        alt={selectedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Thumbnail Selector */}
                    {productImages.length > 1 && (
                      <div className="flex items-center gap-3">
                        {productImages.map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveImageIndex(idx)}
                            className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all bg-white shadow-sm ${
                              activeImageIndex === idx
                                ? 'border-amber-500 scale-105'
                                : 'border-stone-200 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Astrotalk Exact Benchmark: Dark Glassmorphic Free Gift Pill (Image 1) */}
                    <div className="bg-stone-950/95 backdrop-blur-md border border-stone-800 text-white rounded-2xl px-4 py-3.5 flex items-center justify-between shadow-xl">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">🎁</span>
                        <span className="text-xs sm:text-sm font-medium text-stone-100">
                          Free Selenite Charging Wand + Sacred Pouch Included
                        </span>
                      </div>
                      <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider shrink-0 ml-3">
                        FREE GIFT
                      </span>
                    </div>

                    {/* 4 Trust Highlights Below Gallery */}
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="bg-white border border-stone-200 rounded-2xl p-3.5 flex items-start gap-3 shadow-sm">
                        <span className="text-2xl text-amber-600">📜</span>
                        <div>
                          <h4 className="text-xs font-bold text-stone-900">Lab Tested Gemstone</h4>
                          <p className="text-[10px] text-stone-500">100% natural unheated mineral</p>
                        </div>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-2xl p-3.5 flex items-start gap-3 shadow-sm">
                        <span className="text-2xl text-rose-600">🕉️</span>
                        <div>
                          <h4 className="text-xs font-bold text-stone-900">Vedic Consecration</h4>
                          <p className="text-[10px] text-stone-500">Energized with 108 mantras</p>
                        </div>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-2xl p-3.5 flex items-start gap-3 shadow-sm">
                        <span className="text-2xl text-emerald-600">🚚</span>
                        <div>
                          <h4 className="text-xs font-bold text-stone-900">Free Express Delivery</h4>
                          <p className="text-[10px] text-stone-500">Shipped in sacred packaging in 24h</p>
                        </div>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-2xl p-3.5 flex items-start gap-3 shadow-sm">
                        <span className="text-2xl text-sky-600">🔄</span>
                        <div>
                          <h4 className="text-xs font-bold text-stone-900">Safe Transit Guarantee</h4>
                          <p className="text-[10px] text-stone-500">100% exchange if damaged in transit</p>
                        </div>
                      </div>
                    </div>
                  </div>


                  {/* ── RIGHT COLUMN: High-Conversion E-Commerce Panel ───────── */}
                  <div className="lg:col-span-6 space-y-4">

                    {/* Real-time Urgency & Social Proof Ticker */}
                    <div className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5 flex items-center justify-between text-xs text-rose-900 font-medium">
                      <div className="flex items-center gap-2">
                        <span className="animate-pulse text-base">🔥</span>
                        <span>14 devotees ordered this in the last 3 hours</span>
                      </div>
                      <span className="text-[11px] font-bold text-rose-900 bg-rose-100 px-2.5 py-0.5 rounded-full">
                        Only 3 Left Today
                      </span>
                    </div>

                    {/* Title & Astrological Match */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase font-bold tracking-widest text-purple-800">
                          ✦ {selectedProduct.label}
                        </span>
                        <span className="text-stone-300">•</span>
                        <span className="text-xs text-stone-600 font-medium">
                          Rashi: {meta.rashi}
                        </span>
                      </div>
                      <h1 className="text-2xl sm:text-4xl font-serif font-extrabold text-stone-900 leading-tight">
                        {selectedProduct.name}
                      </h1>
                    </div>

                    {/* Star Rating & Social Proof */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-amber-500 text-sm">
                        <span>★★★★★</span>
                        <span className="text-stone-900 font-bold text-xs font-sans">4.96/5</span>
                      </div>
                      <span className="text-stone-300">•</span>
                      <span className="text-xs text-stone-600 font-medium">
                        {meta.reviewsCount} Verified Customer Reviews
                      </span>
                      <span className="text-stone-300">•</span>
                      <span className="text-xs text-emerald-700 font-bold">
                        ✓ 100% Original
                      </span>
                    </div>

                    {/* Pricing Box */}
                    <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="flex items-baseline gap-3">
                        <span className="text-3xl sm:text-4xl font-black text-stone-900 font-sans">
                          ₹{totalPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-base text-stone-400 line-through font-mono">
                          ₹{totalOriginalPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full uppercase">
                          Save {discountPercent}%
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-500">
                        Inclusive of all taxes • Free express shipping across India with sacred protective packaging
                      </p>
                    </div>

                    {/* Variant Selectors */}
                    {selectedProduct.pricingType === 'per-gram' && (
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">
                          Select Weight Package (Grams):
                        </label>
                        <select
                          value={form.weight}
                          onChange={onFieldChange('weight')}
                          className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
                        >
                          {GRAM_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {selectedProduct.pricingType === 'size-based' && selectedProduct.sizes && (
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">
                          Select Specimen Dimensions / Size:
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {selectedProduct.sizes.map((sz, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setForm(prev => ({ ...prev, sizeIndex: String(idx) }))}
                              className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                                form.sizeIndex === String(idx)
                                  ? 'bg-stone-900 text-white border-stone-900 shadow-md'
                                  : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                              }`}
                            >
                              <span className="block">{sz.label}</span>
                              <span className="block text-[11px] opacity-80">₹{sz.price.toLocaleString('en-IN')}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bead Size for Bracelets */}
                    {selectedProduct.categoryId.includes('bracelet') && (
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">
                          Select Bead Size:
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setForm(p => ({ ...p, beadSize: '8mm' }))}
                            className={`p-3 rounded-xl border text-xs font-bold text-center transition-all ${
                              form.beadSize === '8mm'
                                ? 'bg-stone-900 text-white border-stone-900 shadow'
                                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                            }`}
                          >
                            <span className="block text-sm">8mm Natural Beads</span>
                            <span className="block text-[10px] opacity-75">Daily Comfort & Subtle Grace</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setForm(p => ({ ...p, beadSize: '10mm' }))}
                            className={`p-3 rounded-xl border text-xs font-bold text-center transition-all ${
                              form.beadSize === '10mm'
                                ? 'bg-stone-900 text-white border-stone-900 shadow'
                                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                            }`}
                          >
                            <span className="block text-sm">10mm Potent Energy</span>
                            <span className="block text-[10px] opacity-75">Strong Grounding & Maximum Aura</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Quantity */}
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                        Quantity:
                      </span>
                      <div className="flex items-center gap-3 bg-white border border-stone-300 rounded-xl px-3 py-1.5 shadow-sm">
                        <button
                          type="button"
                          onClick={() => setDetailQty(q => Math.max(1, q - 1))}
                          className="text-base text-stone-500 hover:text-stone-900 px-2"
                        >
                          –
                        </button>
                        <span className="font-mono font-bold text-sm text-stone-900 px-2">{detailQty}</span>
                        <button
                          type="button"
                          onClick={() => setDetailQty(q => q + 1)}
                          className="text-base text-stone-500 hover:text-stone-900 px-2"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Personalized Vedic Consecration Form */}
                    <div className="bg-white border border-amber-300/80 rounded-2xl p-4.5 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg text-amber-600">🕉️</span>
                          <div>
                            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                              Personalized Vedic Consecration
                            </h4>
                            <p className="text-[10px] text-stone-500">
                              Chanted with your Name & Gotra under transit
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsPersonalizeOpen(!isPersonalizeOpen)}
                          className="text-xs text-purple-700 font-bold underline"
                        >
                          {isPersonalizeOpen ? 'Close' : 'Add Details (Free)'}
                        </button>
                      </div>

                      {isPersonalizeOpen && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                          <div>
                            <label className="text-[10px] text-stone-600 block mb-1">Devotee Full Name:</label>
                            <input
                              type="text"
                              value={form.devoteeName}
                              onChange={onFieldChange('devoteeName')}
                              placeholder="e.g. Rahul Sharma"
                              className="w-full bg-[#FAF9F5] border border-stone-300 rounded-lg px-3 py-2 text-stone-900 text-xs focus:ring-1 focus:ring-purple-600"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-stone-600 block mb-1">Gotra or Zodiac Rashi:</label>
                            <input
                              type="text"
                              value={form.gotraOrRashi}
                              onChange={onFieldChange('gotraOrRashi')}
                              placeholder="e.g. Kashyap / Simha (Leo)"
                              className="w-full bg-[#FAF9F5] border border-stone-300 rounded-lg px-3 py-2 text-stone-900 text-xs focus:ring-1 focus:ring-purple-600"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Astrotalk Exact Benchmark: Dark Glassmorphic Free Gift Pill (Image 1) */}
                    <div className="bg-stone-950/95 backdrop-blur-md border border-stone-800 text-white rounded-2xl px-4 py-3 flex items-center justify-between shadow-lg">
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">🎁</span>
                        <span className="text-xs sm:text-sm font-medium text-stone-100">
                          Free Selenite Charging Wand + Sacred Pouch Included
                        </span>
                      </div>
                      <span className="text-emerald-400 font-bold text-[11px] sm:text-xs uppercase tracking-wider shrink-0 ml-2">
                        FREE GIFT
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <button
                        onClick={handleSubmitOrder}
                        className="py-4 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold text-xs uppercase tracking-widest rounded-2xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                      >
                        <span className="text-base">⚡</span>
                        <span>BUY NOW ON WHATSAPP</span>
                      </button>

                      <button
                        onClick={handleDetailAddToCart}
                        className="py-4 bg-stone-900 hover:bg-purple-900 text-white font-bold text-xs uppercase tracking-widest rounded-2xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                      >
                        <span>🛒</span>
                        <span>ADD TO SACRED BUNDLE</span>
                      </button>
                    </div>

                    {/* Trust & Conversion Guarantees Strip */}
                    <div className="bg-[#F8F6F0] rounded-2xl p-3.5 border border-amber-200/60 flex items-center justify-around text-center text-[10px] text-stone-700 font-medium">
                      <div className="space-y-0.5">
                        <span className="text-base block">💎</span>
                        <span className="font-bold text-stone-900 block">100% Genuine</span>
                        <span className="text-[9px] text-stone-500">Certified Natural</span>
                      </div>
                      <div className="w-[1px] h-7 bg-stone-300" />
                      <div className="space-y-0.5">
                        <span className="text-base block">🪔</span>
                        <span className="font-bold text-stone-900 block">Vedic Energized</span>
                        <span className="text-[9px] text-stone-500">108 Chants Included</span>
                      </div>
                      <div className="w-[1px] h-7 bg-stone-300" />
                      <div className="space-y-0.5">
                        <span className="text-base block">🚚</span>
                        <span className="font-bold text-stone-900 block">Free Shipping</span>
                        <span className="text-[9px] text-stone-500">Dispatched in 24h</span>
                      </div>
                      <div className="w-[1px] h-7 bg-stone-300" />
                      <div className="space-y-0.5">
                        <span className="text-base block">📞</span>
                        <span className="font-bold text-stone-900 block">Astro Advice</span>
                        <span className="text-[9px] text-stone-500">WhatsApp Support</span>
                      </div>
                    </div>

                    {/* Accordion Tabs */}
                    <div className="border border-stone-200 rounded-2xl divide-y divide-stone-200 overflow-hidden bg-white shadow-sm">
                      <div>
                        <button
                          onClick={() => setActiveAccordion(activeAccordion === 'benefits' ? ('' as any) : 'benefits')}
                          className="w-full px-5 py-3.5 flex items-center justify-between text-left font-serif font-bold text-xs sm:text-sm text-stone-900 hover:text-purple-800 transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <span>💎</span> Spiritual Powers & Healing Benefits
                          </span>
                          <span>{activeAccordion === 'benefits' ? '−' : '+'}</span>
                        </button>
                        {activeAccordion === 'benefits' && (
                          <div className="px-5 pb-5 text-xs text-stone-600 space-y-3.5 leading-relaxed">
                            <p className="text-stone-700 font-medium">{selectedProduct.desc}</p>
                            
                            {/* 4 Astrotalk-style Benefit Feature Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                              <div className="bg-[#FAF9F5] p-3 rounded-xl border border-stone-200/80 space-y-1">
                                <span className="font-bold text-stone-900 text-xs flex items-center gap-1.5">
                                  <span>💰</span> Wealth & Prosperity Magnet
                                </span>
                                <p className="text-[11px] text-stone-600">
                                  Attracts commercial opportunities, career promotions, and clears money blockages.
                                </p>
                              </div>
                              <div className="bg-[#FAF9F5] p-3 rounded-xl border border-stone-200/80 space-y-1">
                                <span className="font-bold text-stone-900 text-xs flex items-center gap-1.5">
                                  <span>🔥</span> Solar Confidence & Drive
                                </span>
                                <p className="text-[11px] text-stone-600">
                                  Stimulates the Manipura chakra to eliminate self-doubt, fear, and hesitation.
                                </p>
                              </div>
                              <div className="bg-[#FAF9F5] p-3 rounded-xl border border-stone-200/80 space-y-1">
                                <span className="font-bold text-stone-900 text-xs flex items-center gap-1.5">
                                  <span>🛡️</span> Nazar & Auric Protection
                                </span>
                                <p className="text-[11px] text-stone-600">
                                  Creates a protective vibrational shield deflecting evil eye and psychic drain.
                                </p>
                              </div>
                              <div className="bg-[#FAF9F5] p-3 rounded-xl border border-stone-200/80 space-y-1">
                                <span className="font-bold text-stone-900 text-xs flex items-center gap-1.5">
                                  <span>🧠</span> Focus & Decision Making
                                </span>
                                <p className="text-[11px] text-stone-600">
                                  Grounds restless mental chatter, sharpening focus during critical business moves.
                                </p>
                              </div>
                            </div>

                            {selectedProduct.benefits && selectedProduct.benefits.length > 0 && (
                              <ul className="space-y-1.5 pt-2 border-t border-stone-100">
                                {selectedProduct.benefits.map((b, i) => (
                                  <li key={i} className="flex items-start gap-2 text-[11px]">
                                    <span className="text-amber-600 font-bold">✦</span>
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            <div className="pt-2 text-[11px] text-purple-800 font-mono font-medium">
                              ⚡ Astrological Resonant Frequency: {selectedProduct.resonance}
                            </div>
                          </div>
                        )}
                      </div>

                      <div>
                        <button
                          onClick={() => setActiveAccordion(activeAccordion === 'astrology' ? ('' as any) : 'astrology')}
                          className="w-full px-5 py-3.5 flex items-center justify-between text-left font-serif font-bold text-xs sm:text-sm text-stone-900 hover:text-purple-800 transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <span>🪐</span> Astrological & Chakra Alignment
                          </span>
                          <span>{activeAccordion === 'astrology' ? '−' : '+'}</span>
                        </button>
                        {activeAccordion === 'astrology' && (
                          <div className="px-5 pb-4 text-xs text-stone-600 space-y-2.5 leading-relaxed">
                            <div className="grid grid-cols-2 gap-2 text-[11px]">
                              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                                <span className="text-stone-400 block">Ruling Planet:</span>
                                <span className="text-stone-900 font-bold">{meta.planet}</span>
                              </div>
                              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                                <span className="text-stone-400 block">Compatible Signs:</span>
                                <span className="text-stone-900 font-bold">{meta.rashi}</span>
                              </div>
                              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                                <span className="text-stone-400 block">Chakra Node:</span>
                                <span className="text-stone-900 font-bold">{meta.chakra}</span>
                              </div>
                              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                                <span className="text-stone-400 block">Auspicious Day:</span>
                                <span className="text-stone-900 font-bold">{meta.bestDay}</span>
                              </div>
                            </div>
                            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-stone-800 text-xs">
                              <span className="font-bold block text-stone-900">Sacred Seed Mantra:</span>
                              <span className="font-mono italic text-purple-900">{meta.mantra}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div>
                        <button
                          onClick={() => setActiveAccordion(activeAccordion === 'howToWear' ? ('' as any) : 'howToWear')}
                          className="w-full px-5 py-3.5 flex items-center justify-between text-left font-serif font-bold text-xs sm:text-sm text-stone-900 hover:text-purple-800 transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <span>🔮</span> How to Cleanse & Activate
                          </span>
                          <span>{activeAccordion === 'howToWear' ? '−' : '+'}</span>
                        </button>
                        {activeAccordion === 'howToWear' && (
                          <div className="px-5 pb-5 text-xs text-stone-600 space-y-3 leading-relaxed">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                                <span className="font-bold text-stone-900 block">✋ Finger / Hand:</span>
                                <span className="text-stone-600">Index finger / Right wrist for wealth manifestation; Left for healing.</span>
                              </div>
                              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                                <span className="font-bold text-stone-900 block">🌅 Auspicious Muhurat:</span>
                                <span className="text-stone-600">{meta.bestDay} morning after taking a bath.</span>
                              </div>
                            </div>
                            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl space-y-1 text-xs">
                              <span className="font-bold text-amber-950 block">🪔 Sacred Seed Activation Mantra:</span>
                              <span className="font-mono font-bold text-purple-900 block text-xs">{meta.mantra}</span>
                              <span className="text-[10px] text-amber-800 block">Chant 11 or 108 times holding the item in your right palm facing East.</span>
                            </div>
                            <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl text-rose-950 text-xs">
                              <span className="font-bold block text-rose-900">⚠️ Care & Cleansing Rule:</span>
                              <span className="text-[11px] text-rose-800">
                                Cleanse monthly by placing overnight on the free Selenite charging plate. Never soak in chemical cleaning solutions or water.
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div>
                        <button
                          onClick={() => setActiveAccordion(activeAccordion === 'packaging' ? ('' as any) : 'packaging')}
                          className="w-full px-5 py-3.5 flex items-center justify-between text-left font-serif font-bold text-xs sm:text-sm text-stone-900 hover:text-purple-800 transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <span>📦</span> What is Inside Your Sacred Package
                          </span>
                          <span>{activeAccordion === 'packaging' ? '−' : '+'}</span>
                        </button>
                        {activeAccordion === 'packaging' && (
                          <div className="px-5 pb-4 text-xs text-stone-600 space-y-1.5 leading-relaxed">
                            <p>✦ 1x 100% Genuine Certified {selectedProduct.name}</p>
                            <p>✦ 1x Natural Selenite Cleansing Plate (Free Gift)</p>
                            <p>✦ 1x Consecrated Red Velvet Mandir Pouch</p>
                            <p>✦ 1x Certificate of Gemological Authenticity</p>
                            <p>✦ 1x Vedic Activation & Mantra Instruction Booklet</p>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Verified Customer Reviews Section */}
                <div className="pt-12 border-t border-stone-200 space-y-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-purple-800 font-bold block">
                        ✦ Devotee Experiences
                      </span>
                      <h3 className="text-2xl font-serif font-bold text-stone-900">
                        Verified Customer Reviews
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-stone-200 shadow-sm">
                      <span className="text-2xl font-black text-amber-500 font-sans">4.96</span>
                      <div className="text-left text-xs">
                        <div className="text-amber-500">★★★★★</div>
                        <span className="text-[10px] text-stone-500">Based on {meta.reviewsCount} reviews</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {[
                      {
                        name: 'Pooja Aggarwal',
                        loc: 'New Delhi',
                        date: '3 days ago',
                        stars: '★★★★★',
                        title: 'Felt the shift in energy within 48 hours!',
                        comment: 'The bead quality and raw crystallization is so pristine. You can literally feel the peaceful vibrational charge. The personalized mantra energization made it so intimate.',
                      },
                      {
                        name: 'Vikramaditya Rao',
                        loc: 'Bengaluru',
                        date: '1 week ago',
                        stars: '★★★★★',
                        title: 'Magnificent packing & authentic certificate',
                        comment: 'Came with the selenite charging piece and authentication card. I wear this during my morning trading and meditation sessions. It has brought tremendous grounded focus.',
                      },
                      {
                        name: 'Dr. Meenakshi Sundaram',
                        loc: 'Chennai',
                        date: '2 weeks ago',
                        stars: '★★★★★',
                        title: '100% genuine stone, verified by our gemologist',
                        comment: 'So many sellers online provide fake resin stones. I checked this under refractometer and it is completely natural untreated mineral. Blessings to Astrohealer4U!',
                      },
                    ].map((rev, idx) => (
                      <div key={idx} className="bg-white border border-stone-200 rounded-2xl p-5 space-y-2 text-xs shadow-sm">
                        <div className="flex items-center justify-between">
                          <div className="text-amber-500 text-sm">{rev.stars}</div>
                          <span className="text-[10px] text-stone-400">{rev.date}</span>
                        </div>
                        <h4 className="font-serif font-bold text-stone-900 text-sm leading-snug">
                          {rev.title}
                        </h4>
                        <p className="text-stone-600 leading-relaxed font-light">
                          "{rev.comment}"
                        </p>
                        <div className="pt-2 flex items-center justify-between border-t border-stone-100 text-[10px]">
                          <span className="font-bold text-purple-900">{rev.name} ({rev.loc})</span>
                          <span className="text-emerald-700 font-bold">✓ Verified Purchase</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Frequently Paired With */}
                <div className="pt-10 border-t border-stone-200 space-y-6">
                  <div className="space-y-1">
                    <span className="text-xs uppercase tracking-widest text-purple-800 font-bold block">
                      ✦ Sacred Synergy Pairings
                    </span>
                    <h3 className="text-xl font-serif font-bold text-stone-900">
                      Frequently Worn Together for Maximum Potency
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                    {shopSubProducts
                      .filter(p => p.id !== selectedProduct.id)
                      .slice(0, 3)
                      .map(pair => (
                        <div
                          key={pair.id}
                          className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-all"
                        >
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-stone-50 shrink-0">
                            <img src={pair.image} alt={pair.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow space-y-1">
                            <h4 className="font-serif font-bold text-xs text-stone-900 line-clamp-1">
                              {pair.name}
                            </h4>
                            <span className="text-[11px] font-black text-stone-900 block font-sans">
                              ₹{pair.basePrice.toLocaleString('en-IN')}
                            </span>
                            <button
                              onClick={() => handleOpenProduct(pair)}
                              className="text-[10px] font-bold text-purple-700 hover:text-purple-900 underline"
                            >
                              View Pairing →
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* ── STICKY BOTTOM CONVERSION BAR (APPEARS ON SCROLL) ────────── */}
                {showStickyBar && (
                  <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 p-3 sm:p-4 shadow-2xl animate-fade-in-up">
                    <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={selectedProduct.image}
                          alt={selectedProduct.name}
                          className="w-11 h-11 rounded-xl object-cover border border-stone-200"
                        />
                        <div>
                          <h4 className="text-xs sm:text-sm font-serif font-bold text-stone-900 line-clamp-1">
                            {selectedProduct.name}
                          </h4>
                          <span className="text-xs font-black text-emerald-700 font-sans">
                            ₹{totalPrice.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSubmitOrder()}
                          className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95"
                        >
                          Buy on WhatsApp
                        </button>
                        <button
                          onClick={handleDetailAddToCart}
                          className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95 hidden sm:inline-block"
                        >
                          Add to Bundle
                        </button>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            );
          })()}

        </div>
      </section>

    </div>
  );
}
