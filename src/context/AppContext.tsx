'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { ShopProduct, SHOP_PRODUCTS_DATA, ConsultationService, SERVICES, FAQ_ITEMS_DEFAULT, TESTIMONIALS_DEFAULT, TestimonialItem, FaqItem, ShopCategory, SubCrystalProduct, SHOP_CATEGORIES, CRYSTAL_SUB_PRODUCTS } from '@/lib/data';
import { generateCelestialTone } from '@/lib/audio';

interface CartItem extends ShopProduct {
  qty: number;
}

interface AppContextType {
  // Navigation
  activeTab: string;
  switchTab: (tab: string) => void;

  // Audio
  audioEnabled: boolean;
  toggleAudio: () => void;
  playTone: (freq: number, type?: OscillatorType, vol?: number) => void;

  // Cart
  cart: CartItem[];
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  adjustQty: (id: string, change: number) => void;
  cartTotal: number;
  cartCount: number;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (id: string) => void;

  // Toast
  toasts: Toast[];
  showToast: (message: string) => void;

  // Booking Modal
  booking: ConsultationService | null;
  openBooking: (service: ConsultationService) => void;
  closeBooking: () => void;
  selectedMode: 'Chat' | 'Call' | 'Video Call';
  setSelectedMode: (mode: 'Chat' | 'Call' | 'Video Call') => void;
  isFormVisible: boolean;

  // Admin dynamic states
  heroTitle: string;
  heroSub: string;
  heroStats: { charts: string; clientPraise: string; spiritualEthics: string };
  services: ConsultationService[];
  displayedServices: string[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  officeAddress: string;
  contactEmail: string;
  contactPhone: string;

  updateHero: (title: string, sub: string, stats: { charts: string; clientPraise: string; spiritualEthics: string }) => void;
  updateDisplayedServices: (ids: string[]) => void;
  addTestimonial: (t: TestimonialItem) => void;
  addFaq: (f: FaqItem) => void;
  editFaq: (index: number, f: FaqItem) => void;
  deleteFaq: (index: number) => void;
  addService: (s: ConsultationService) => void;
  editService: (id: string, updatedFields: Partial<ConsultationService>) => void;
  deleteService: (id: string) => void;
  updateContactInfo: (address: string, email: string, phone: string) => void;

  // Shop management
  shopCategories: ShopCategory[];
  shopSubProducts: SubCrystalProduct[];
  addShopCategory: (cat: ShopCategory) => void;
  editShopCategory: (id: string, fields: Partial<ShopCategory>) => void;
  deleteShopCategory: (id: string) => void;
  addShopSubProduct: (prod: SubCrystalProduct) => void;
  editShopSubProduct: (id: string, fields: Partial<SubCrystalProduct>) => void;
  deleteShopSubProduct: (id: string) => void;

  // Admin credentials
  adminEmail: string | null; // null = not signed in
  checkAdminSession: () => Promise<void>;
  loginAdmin: (email: string, password: string) => Promise<string | null>; // resolves to an error message, or null
  logoutAdmin: () => Promise<boolean>;
  updateAdminCredentials: (email: string, password: string) => Promise<boolean>;
}

interface Toast {
  id: string;
  message: string;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const activeTab = pathname === '/' ? 'home' : pathname.slice(1);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Booking Modal state
  const [booking, setBooking] = useState<ConsultationService | null>(null);
  const [selectedMode, setSelectedMode] = useState<'Chat' | 'Call' | 'Video Call'>('Chat');
  const [isFormVisible, setIsFormVisible] = useState(false);

  // Admin dynamic states
  const [heroTitle, setHeroTitle] = useState('Unveil Your Cosmic Blueprint');
  const [heroSub, setHeroSub] = useState('We align physical objects, cosmic transits, and customized daily astrological calendars to guide your spatial and spiritual energy toward harmonic tranquility.');
  const [heroStats, setHeroStats] = useState({ charts: '12,500+', clientPraise: '4.96', spiritualEthics: '100%' });
  const [services, setServices] = useState<ConsultationService[]>(SERVICES);
  const [displayedServices, setDisplayedServices] = useState<string[]>(['s2', 's1', 's3']);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(TESTIMONIALS_DEFAULT);
  const [faqs, setFaqs] = useState<FaqItem[]>(FAQ_ITEMS_DEFAULT);
  
  // Contact details states
  const [officeAddress, setOfficeAddress] = useState('amar complex Garhdiwala punjab');
  const [contactEmail, setContactEmail] = useState('astrohealer4u@gmail.com');
  const [contactPhone, setContactPhone] = useState('9041544404');

  // Shop management states
  const [shopCategories, setShopCategories] = useState<ShopCategory[]>(SHOP_CATEGORIES);
  const [shopSubProducts, setShopSubProducts] = useState<SubCrystalProduct[]>(CRYSTAL_SUB_PRODUCTS);

  // Admin credentials
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  // Load from database on mount safely
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch('/api/db');
        const data = await res.json();
        if (data.success) {
          setHeroTitle(data.heroTitle);
          setHeroSub(data.heroSub);
          setHeroStats(data.heroStats);
          setServices(data.services);
          setDisplayedServices(data.displayedServices);
          setTestimonials(data.testimonials);
          setFaqs(data.faqs);
          setOfficeAddress(data.officeAddress);
          setContactEmail(data.contactEmail);
          setContactPhone(data.contactPhone);
          setShopCategories(data.shopCategories);
          setShopSubProducts(data.shopSubProducts);
        }
      } catch (err) {
        console.error('Failed to load database config, falling back:', err);
      }
    };
    loadData();
  }, []);

  const showToast = useCallback((message: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  // Saves an admin change. Returns false and tells the admin when it was not stored.
  const saveToDb = useCallback(async (action: string, data: unknown): Promise<boolean> => {
    try {
      const res = await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, data }),
      });
      if (res.ok) return true;
      if (res.status === 401) {
        setAdminEmail(null);
        showToast('Not saved: your session has ended. Please log in again.');
        return false;
      }
    } catch (e) {
      console.error(e);
    }
    showToast('Not saved: the change could not be stored in the database.');
    return false;
  }, [showToast]);

  const updateHero = useCallback(async (title: string, sub: string, stats: typeof heroStats) => {
    setHeroTitle(title);
    setHeroSub(sub);
    setHeroStats(stats);
    await saveToDb('updateHero', { title, sub, stats });
  }, [saveToDb]);

  const updateDisplayedServices = useCallback(async (ids: string[]) => {
    setDisplayedServices(ids);
    await saveToDb('updateDisplayedServices', { ids });
  }, [saveToDb]);

  const addTestimonial = useCallback(async (t: TestimonialItem) => {
    setTestimonials(prev => [t, ...prev]);
    await saveToDb('addTestimonial', t);
  }, [saveToDb]);

  const addFaq = useCallback(async (f: FaqItem) => {
    setFaqs(prev => [...prev, f]);
    await saveToDb('addFaq', f);
  }, [saveToDb]);

  const editFaq = useCallback(async (index: number, f: FaqItem) => {
    setFaqs(prev => prev.map((item, idx) => idx === index ? f : item));
    await saveToDb('editFaq', { index, ...f });
  }, [saveToDb]);

  const deleteFaq = useCallback(async (index: number) => {
    setFaqs(prev => prev.filter((_, idx) => idx !== index));
    await saveToDb('deleteFaq', { index });
  }, [saveToDb]);

  const addService = useCallback(async (s: ConsultationService) => {
    setServices(prev => [...prev, s]);
    await saveToDb('addService', s);
  }, [saveToDb]);

  const editService = useCallback(async (id: string, updatedFields: Partial<ConsultationService>) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...updatedFields } : s));
    await saveToDb('editService', { id, fields: updatedFields });
  }, [saveToDb]);

  const deleteService = useCallback(async (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
    setDisplayedServices(prev => prev.filter(item => item !== id));
    await saveToDb('deleteService', { id });
  }, [saveToDb]);

  const updateContactInfo = useCallback(async (address: string, email: string, phone: string) => {
    setOfficeAddress(address);
    setContactEmail(email);
    setContactPhone(phone);
    await saveToDb('updateContactInfo', { address, email, phone });
  }, [saveToDb]);

  // Shop CRUD
  const addShopCategory = useCallback(async (cat: ShopCategory) => {
    setShopCategories(prev => [...prev, cat]);
    await saveToDb('addShopCategory', cat);
  }, [saveToDb]);

  const editShopCategory = useCallback(async (id: string, fields: Partial<ShopCategory>) => {
    setShopCategories(prev => prev.map(c => c.id === id ? { ...c, ...fields } : c));
    await saveToDb('editShopCategory', { id, fields });
  }, [saveToDb]);

  const deleteShopCategory = useCallback(async (id: string) => {
    setShopCategories(prev => prev.filter(c => c.id !== id));
    setShopSubProducts(prev => prev.filter(p => p.categoryId !== id));
    await saveToDb('deleteShopCategory', { id });
  }, [saveToDb]);

  const addShopSubProduct = useCallback(async (prod: SubCrystalProduct) => {
    setShopSubProducts(prev => [...prev, prod]);
    await saveToDb('addShopSubProduct', prod);
  }, [saveToDb]);

  const editShopSubProduct = useCallback(async (id: string, fields: Partial<SubCrystalProduct>) => {
    setShopSubProducts(prev => prev.map(p => p.id === id ? { ...p, ...fields } : p));
    await saveToDb('editShopSubProduct', { id, fields });
  }, [saveToDb]);

  const deleteShopSubProduct = useCallback(async (id: string) => {
    setShopSubProducts(prev => prev.filter(p => p.id !== id));
    await saveToDb('deleteShopSubProduct', { id });
  }, [saveToDb]);

  const checkAdminSession = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/session');
      if (res.ok) setAdminEmail((await res.json()).email);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const loginAdmin = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) return data.error as string;
      setAdminEmail(data.email);
      return null;
    } catch (e) {
      console.error(e);
      return 'Could not reach the server. Please try again.';
    }
  }, []);

  const logoutAdmin = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/session', { method: 'DELETE' });
      if (!res.ok) return false;
      setAdminEmail(null);
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  }, []);

  const updateAdminCredentials = useCallback(async (email: string, password: string) => {
    const saved = await saveToDb('updateAdminCredentials', { email, password });
    if (saved) setAdminEmail(email);
    return saved;
  }, [saveToDb]);

  useEffect(() => {
    if (booking) {
      const timer = setTimeout(() => setIsFormVisible(true), 50);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setIsFormVisible(false), 0);
      return () => clearTimeout(timer);
    }
  }, [booking]);

  const playTone = useCallback((freq: number, type: OscillatorType = 'sine', vol: number = 0.25) => {
    if (audioEnabled) generateCelestialTone(freq, type, vol, audioEnabled);
  }, [audioEnabled]);

  const switchTab = useCallback((tab: string) => {
    generateCelestialTone(440, 'sine', 0.1, audioEnabled);
    const path = tab === 'home' ? '/' : `/${tab}`;
    router.push(path);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [audioEnabled, router]);

  const toggleAudio = useCallback(() => {
    setAudioEnabled(prev => {
      const next = !prev;
      if (next) generateCelestialTone(880, 'sine', 0.1, true);
      showToast(next ? 'Sound is on' : 'Sound is off');
      return next;
    });
  }, [showToast]);

  const addToCart = useCallback((id: string) => {
    const product = SHOP_PRODUCTS_DATA.find(p => p.id === id);
    if (!product) return;
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing) return prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    generateCelestialTone(523.25, 'triangle', 0.22, audioEnabled);
    showToast(`Added ${product.name} to your cart`);
  }, [audioEnabled, showToast]);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => {
      const item = prev.find(i => i.id === id);
      if (item) showToast(`Removed ${item.name} from your cart`);
      return prev.filter(i => i.id !== id);
    });
    generateCelestialTone(293.66, 'sine', 0.15, audioEnabled);
  }, [audioEnabled, showToast]);

  const adjustQty = useCallback((id: string, change: number) => {
    setCart(prev => {
      const item = prev.find(i => i.id === id);
      if (!item) return prev;
      const newQty = item.qty + change;
      if (newQty <= 0) {
        generateCelestialTone(293.66, 'sine', 0.15, audioEnabled);
        showToast("Removed from your cart");
        return prev.filter(i => i.id !== id);
      }
      generateCelestialTone(392.00, 'sine', 0.1, audioEnabled);
      return prev.map(i => i.id === id ? { ...i, qty: newQty } : i);
    });
  }, [audioEnabled, showToast]);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist(prev => {
      if (prev.includes(id)) {
        generateCelestialTone(293.66, 'sine', 0.1, audioEnabled);
        showToast("Removed from your wishlist");
        return prev.filter(i => i !== id);
      }
      generateCelestialTone(587.33, 'sine', 0.15, audioEnabled);
      showToast("Added to your wishlist");
      return [...prev, id];
    });
  }, [audioEnabled, showToast]);

  const openBooking = useCallback((service: ConsultationService) => {
    playTone(493.88, 'sine', 0.15);
    setIsFormVisible(false);
    setBooking(service);
    setSelectedMode(service.chatPrice !== null ? 'Chat' : 'Call');
  }, [playTone]);

  const closeBooking = useCallback(() => {
    playTone(329.63, 'sine', 0.1);
    setIsFormVisible(false);
    setTimeout(() => setBooking(null), 300);
  }, [playTone]);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <AppContext.Provider value={{
      activeTab, switchTab,
      audioEnabled, toggleAudio, playTone,
      cart, addToCart, removeFromCart, adjustQty, cartTotal, cartCount,
      cartDrawerOpen, setCartDrawerOpen,
      wishlist, toggleWishlist,
      toasts, showToast,
      booking, openBooking, closeBooking, selectedMode, setSelectedMode, isFormVisible,
      heroTitle, heroSub, heroStats, services, displayedServices, testimonials, faqs,
      officeAddress, contactEmail, contactPhone,
      shopCategories, shopSubProducts,
      updateHero, updateDisplayedServices, addTestimonial, addFaq, editFaq, deleteFaq, addService, editService, deleteService, updateContactInfo,
      addShopCategory, editShopCategory, deleteShopCategory, addShopSubProduct, editShopSubProduct, deleteShopSubProduct,
      adminEmail, checkAdminSession, loginAdmin, logoutAdmin, updateAdminCredentials,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
