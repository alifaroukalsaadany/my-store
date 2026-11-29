 "use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";

type Lang = "ar" | "en";
type Product = { id: string; nameAr: string; nameEn: string; category: string; image: string; images: string[]; colors: string[]; sizes: string[]; price?: number; description?: string };
type Order = { id: string; createdAt: string; name: string; phone: string; address: string; product: string; color: string; size: string; notes: string };

const WA = "201004151517";
const ADDRESS = "حدائق حلوان - شارع توتنجي - بجوار بن الغرباوي";
const initialProducts: Product[] = [];

const heroCopies = [
  { arTitle: "أناقتك… تبدأ من اختيارك", arTagline: "اكتشفي اختيارات تكمّل أناقتك كل يوم", enTitle: "Your style. Your statement.", enTagline: "Discover pieces that make every day feel special" },
  { arTitle: "كل إطلالة… ليها حكاية", arTagline: "اختاري القطعة اللي تعبّر عنك", enTitle: "Every look tells a story.", enTagline: "Find the piece that feels like you" },
  { arTitle: "تفاصيل صغيرة… وأناقة كبيرة", arTagline: "جددي إطلالتك بلمسة مختلفة", enTitle: "Little details. Lasting style.", enTagline: "Refresh your look with something special" },
  { arTitle: "كوني دايمًا على طبيعتك", arTagline: "ستايل يليق بيكي في كل وقت", enTitle: "Always be yourself.", enTagline: "A style that feels right, every day" },
  { arTitle: "اختاري إحساسك… والباقي علينا", arTagline: "اكتشفي مجموعتنا واختاري الأقرب ليكي", enTitle: "Choose your feeling.", enTagline: "Explore the collection and find your favorite" }
];

const copy = {
  ar: {
    tagline:"اكتشفي اختيارات تكمّل أناقتك كل يوم", collection:"تسوقي المجموعة", all:"كل القطع", shirts:"قمصان وكاجوال", knit:"تريكو وجواكت", outfits:"أطقم خروج",
    preview:"وضع المعاينة", add:"إضافة قطعة جديدة", change:"تغيير الصورة", order:"اطلبي الآن مباشرة", unknown:"السعر غير مُعرّف حاليًا", favorite:"المفضلة", saved:"إزالة من المفضلة", saveFavorite:"إضافة للمفضلة",
    location:"زورينا في المتجر", address:ADDRESS, whatsapp:"تواصلي عبر واتساب", benefitTitle:"تسوق أسهل… ووقتك أغلى",
    benefit:"اطلبي من مكانك بدل مشوار طويل من المناطق البعيدة، وسجّلي طلبك مباشرة دون انتظار الرد على رسائل السوشيال ميديا.",
    owner:"إشعارات الإدارة", ownerKey:"مفتاح الإدارة", load:"عرض الطلبات", close:"إغلاق", noOrders:"لا توجد طلبات حتى الآن.",
    formTitle:"إتمام الطلب", customer:"الاسم", phone:"رقم الهاتف / واتساب", area:"المنطقة وعنوان التوصيل", piece:"القطعة المختارة",
    color:"اللون", size:"المقاس", notes:"ملاحظات إضافية", submit:"تأكيد الطلب", cancel:"إلغاء", success:"تم تسجيل طلبك بنجاح",
    orderId:"رقم الطلب", summary:"ملخص الطلب", forward:"إرسال الملخص إلى واتساب", required:"يرجى استكمال البيانات المطلوبة.",
    newNameAr:"اسم القطعة بالعربية", newNameEn:"اسم القطعة بالإنجليزية", category:"التصنيف", save:"إضافة القطعة", shirtsOpt:"قمصان وكاجوال", knitOpt:"تريكو وجواكت", outfitsOpt:"أطقم خروج",
    adminHint:"أدخلي مفتاح الإدارة لعرض الطلبات المحفوظة.", empty:"اكتشفي قطعنا المختارة بعناية.", priceLine:"السعر غير مُعرّف حاليًا"
  },
  en: {
    tagline:"Discover pieces that make every day feel special", collection:"Shop the collection", all:"All pieces", shirts:"Shirts & Casual", knit:"Knitwear & Jackets", outfits:"Outfits",
    preview:"Preview Mode", add:"Add New Piece", change:"Change Photo", order:"Order Directly", unknown:"Price: Unknown", favorite:"Favorites", saved:"Remove from favorites", saveFavorite:"Add to favorites",
    location:"Visit our boutique", address:ADDRESS, whatsapp:"Chat on WhatsApp", benefitTitle:"A simpler way to shop",
    benefit:"Order from wherever you are instead of travelling from distant areas. Submit your order directly without waiting for slow social-media replies.",
    owner:"Owner Orders", ownerKey:"Owner access key", load:"View orders", close:"Close", noOrders:"No orders yet.",
    formTitle:"Complete your order", customer:"Customer name", phone:"Phone / WhatsApp", area:"Area and delivery address", piece:"Selected piece",
    color:"Color", size:"Size", notes:"Additional notes", submit:"Confirm order", cancel:"Cancel", success:"Your order has been received",
    orderId:"Order ID", summary:"Order summary", forward:"Forward summary to WhatsApp", required:"Please complete the required fields.",
    newNameAr:"Piece name in Arabic", newNameEn:"Piece name in English", category:"Category", save:"Add piece", shirtsOpt:"Shirts & Casual", knitOpt:"Knitwear & Jackets", outfitsOpt:"Outfits",
    adminHint:"Enter the owner access key to view saved orders.", empty:"Discover our carefully selected pieces.", priceLine:"Price: Unknown"
  }
};

function loopImages(images: string[]) {
  return images.length > 1 ? [images[images.length - 1], ...images, images[0]] : images;
}
function slidePosition(index: number) {
  return `translateX(${-index * 100}%)`;
}

function makeId() {
  return "LV" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("ar");
  const [preview, setPreview] = useState(false);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [productsLoading, setProductsLoading] = useState(true);
  const [heroImage, setHeroImage] = useState("");
  const [heroCopyIndex, setHeroCopyIndex] = useState(0);
  const [heroReady, setHeroReady] = useState(false);
  const [imageIndexes, setImageIndexes] = useState<Record<string, number>>({});
  const [imageReset, setImageReset] = useState<Record<string, boolean>>({});
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedImageReset, setSelectedImageReset] = useState(false);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Product | null>(null);
  const [done, setDone] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [ownerKey, setOwnerKey] = useState("");
  const [ownerError, setOwnerError] = useState("");
  const [form, setForm] = useState({ name:"", phone:"", address:"", color:"", size:"", notes:"" });
  const [newPiece, setNewPiece] = useState({ nameAr:"", nameEn:"", category:"shirts" });
  const [addOpen, setAddOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoritesReady, setFavoritesReady] = useState(false);
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const touchStartX = useRef<number | null>(null);
  const t = copy[lang];
  const isAr = lang === "ar";

  const visibleProducts = useMemo(() => products.filter(p => (filter === "all" || p.category === filter) && (!favoritesOnly || favoriteIds.includes(p.id))), [products, filter, favoritesOnly, favoriteIds]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("level-favorite-products") || "[]");
      if (Array.isArray(saved)) setFavoriteIds(saved.filter((id): id is string => typeof id === "string"));
    } catch {}
    setFavoritesReady(true);
  }, []);

  useEffect(() => {
    if (!favoritesReady) return;
    try { localStorage.setItem("level-favorite-products", JSON.stringify(favoriteIds)); } catch {}
  }, [favoriteIds, favoritesReady]);

  useEffect(() => {
    let nextCopy = Math.floor(Math.random() * heroCopies.length);
    try {
      const previousCopy = Number(localStorage.getItem("level-hero-copy-index"));
      if (heroCopies.length > 1 && Number.isInteger(previousCopy) && previousCopy >= 0 && previousCopy < heroCopies.length && nextCopy === previousCopy) {
        nextCopy = (nextCopy + 1 + Math.floor(Math.random() * (heroCopies.length - 1))) % heroCopies.length;
      }
      localStorage.setItem("level-hero-copy-index", String(nextCopy));
    } catch {}
    setHeroCopyIndex(nextCopy);
  }, []);

  useEffect(() => {
    if (!productsLoading && !heroImage) setHeroReady(true);
  }, [productsLoading, heroImage]);

  useEffect(() => {
    let active = true;
    fetch("/api/products", { cache: "no-store" })
      .then(async response => {
        if (!response.ok) throw new Error("Products unavailable");
        const data = await response.json();
        const mapped: Product[] = (data.products || []).map((p: any) => ({
          id: String(p.id), nameAr: p.name, nameEn: p.name, category: typeof p.category === "string" && p.category ? p.category : "غير مصنف",
          image: Array.isArray(p.image_urls) && p.image_urls[0] ? p.image_urls[0] : "",
          images: Array.isArray(p.image_urls) ? p.image_urls.filter((url: any) => typeof url === "string" && url.length > 0) : [],
          colors: Array.isArray(p.colors) ? p.colors : [],
          sizes: Array.isArray(p.sizes) ? p.sizes : [],
          price: Number(p.price || 0), description: p.description || ""
        }));
        if (active) {
          setProducts(mapped);
          const heroImages = mapped.map(p => p.image).filter(Boolean);
          if (heroImages.length) {
            let candidates = heroImages;
            try {
              const previousImage = localStorage.getItem("level-hero-image");
              const withoutPrevious = heroImages.filter(image => image !== previousImage);
              if (withoutPrevious.length) candidates = withoutPrevious;
            } catch {}
            const nextImage = candidates[Math.floor(Math.random() * candidates.length)];
            setHeroImage(nextImage);
            try { localStorage.setItem("level-hero-image", nextImage); } catch {}
          }
        }
      })
      .catch(() => { if (active) setProducts([]); })
      .finally(() => { if (active) setProductsLoading(false); });
    return () => { active = false; };
  }, []);


  useEffect(() => {
    const refreshCart = () => {
      try { const items = JSON.parse(localStorage.getItem("level-shopping-cart") || "[]"); setCartCount(Array.isArray(items) ? items.reduce((sum: number, item: { quantity?: number }) => sum + (Number(item.quantity) || 0), 0) : 0); } catch { setCartCount(0); }
    };
    refreshCart();
    window.addEventListener("level-cart-updated", refreshCart);
    window.addEventListener("storage", refreshCart);
    return () => { window.removeEventListener("level-cart-updated", refreshCart); window.removeEventListener("storage", refreshCart); };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
  }, [lang, isAr]);

  function toggleFavorite(id: string) {
    setFavoriteIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  }

  function uploadFor(id: string, file?: File) {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setProducts(old => old.map(p => p.id === id ? { ...p, image:url, images:[url] } : p));
  }

  function openOrder(product: Product) {
    setSelectedImageIndex(0);
    setSelected(product);
    setForm({ name:"", phone:"", address:"", color:product.colors[0] || "غير محدد", size:product.sizes[0] || "غير محدد", notes:"" });
    setDone(null);
  }

  async function submitOrder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selected || !form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.color || !form.size) return;
    setBusy(true);
    const order: Order = {
      id: makeId(), createdAt: new Date().toISOString(), name:form.name.trim(), phone:form.phone.trim(),
      address:form.address.trim(), product:isAr ? selected.nameAr : selected.nameEn,
      color:form.color, size:form.size, notes:form.notes.trim()
    };
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "";
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";
      let authorization = "";
      if (supabaseUrl && supabaseKey) {
        const { createClient } = await import("@supabase/supabase-js");
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { data } = await supabase.auth.getSession();
        if (data.session?.access_token) authorization = `Bearer ${data.session.access_token}`;
      }
      const response = await fetch("/api/orders", {
        method:"POST",
        headers:{"Content-Type":"application/json", ...(authorization ? { Authorization: authorization } : {})},
        body:JSON.stringify({...order, items:[{name:order.product,color:order.color,size:order.size,quantity:1,price:0}]})
      });
      if (!response.ok) throw new Error("Could not save order");
      setDone(order);
      try {
        const AudioCtx = window.AudioContext;
        const ctx = new AudioCtx();
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.connect(gain); gain.connect(ctx.destination);
        oscillator.frequency.value = 660; gain.gain.value = 0.035;
        oscillator.start(); oscillator.stop(ctx.currentTime + 0.12);
        oscillator.onended = () => void ctx.close();
      } catch {}
    } catch {
      alert(isAr ? "تعذر حفظ الطلب. حاولي مرة أخرى." : "Could not save the order. Please try again.");
    } finally { setBusy(false); }
  }

  async function loadOrders() {
    setOwnerError("");
    try {
      const response = await fetch("/api/orders", { headers:{"x-owner-key":ownerKey} });
      if (!response.ok) throw new Error("Unauthorized or unavailable");
      const data = await response.json();
      setOrders(data.orders || []);
    } catch { setOwnerError(isAr ? "مفتاح غير صحيح أو تعذر تحميل الطلبات." : "Invalid key or unable to load orders."); }
  }

  function forwardWhatsApp(order: Order) {
    const summary = `${t.orderId}: ${order.id}\n${t.customer}: ${order.name}\n${t.phone}: ${order.phone}\n${t.area}: ${order.address}\n${t.piece}: ${order.product}\n${t.color}: ${order.color}\n${t.size}: ${order.size}\n${t.notes}: ${order.notes || "-"}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(summary)}`, "_blank", "noopener,noreferrer");
  }

  function addProduct(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const file = (e.currentTarget.elements.namedItem("newImage") as HTMLInputElement)?.files?.[0];
    const url = file ? URL.createObjectURL(file) : "";
    setProducts(old => [{ id:makeId(), nameAr:newPiece.nameAr || "قطعة جديدة", nameEn:newPiece.nameEn || "New piece", category:newPiece.category, image:url, images:url ? [url] : [], colors:["متعدد"], sizes:["S","M","L","XL"] }, ...old]);
    setAddOpen(false); setNewPiece({nameAr:"",nameEn:"",category:"shirts"});
  }

  const categoryOptions = [
    ["all",t.all],
    ["فساتين", isAr ? "فساتين" : "Dresses"],
    ["بلوزات", isAr ? "بلوزات" : "Blouses"],
    ["بناطيل", isAr ? "بناطيل" : "Trousers"],
    ["أطقم", isAr ? "أطقم" : "Sets"],
    ["تريكو وجواكت", isAr ? "تريكو وجواكت" : "Knitwear & Jackets"],
    ["قمصان", isAr ? "قمصان" : "Shirts"],
    ["غير مصنف", isAr ? "غير مصنف" : "Uncategorized"]
  ];

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1E1E1E]" dir={isAr ? "rtl" : "ltr"}>
      <header className="sticky top-0 z-30 border-b border-[#e8dfd2] bg-[#FAF8F5]/95 backdrop-blur">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 md:px-8">
          <a href="#" dir="ltr" aria-label="LEVEL" className="text-2xl font-black tracking-[.16em] [unicode-bidi:isolate]">LE<span className="text-[#B8860B]">V</span>EL</a>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setLang(isAr ? "en" : "ar")} className="rounded-full border border-[#d8c7a9] bg-white px-3 py-1.5 text-xs font-semibold">{isAr ? "العربية | EN" : "EN | العربية"}</button>
            <a href="/account" aria-label={isAr ? "حسابي / تسجيل الدخول" : "My account / Sign in"} title={isAr ? "حسابي" : "My account"} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8c7a9] bg-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-3.3 3.2-5 7-5s6.3 1.7 7 5" /></svg>
            </a>
            <a href="/cart" aria-label={isAr ? "عربة التسوق" : "Shopping cart"} className="relative flex h-10 min-w-10 items-center justify-center rounded-full border border-[#d8c7a9] bg-white px-2">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L22 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>
              <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B8860D] px-1 text-[10px] font-bold text-white">{cartCount}</span>
            </a>
            <button type="button" onClick={() => setMenuOpen(value => !value)} aria-label={isAr ? "القائمة الرئيسية" : "Main menu"} aria-expanded={menuOpen} className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-[#d8c7a9] bg-white">
              <span className="h-0.5 w-5 rounded-full bg-[#1E1E1E]"></span>
              <span className="h-0.5 w-5 rounded-full bg-[#1E1E1E]"></span>
              <span className="h-0.5 w-5 rounded-full bg-[#1E1E1E]"></span>
            </button>
          </div>
          {menuOpen && <>
            <button type="button" aria-label={isAr ? "إغلاق القائمة" : "Close menu"} onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-black/60" />
            <aside dir={isAr ? "rtl" : "ltr"} aria-label={isAr ? "القائمة الرئيسية" : "Main navigation"} className={"fixed inset-y-0 z-50 w-[min(88vw,420px)] overflow-y-auto bg-[#171717] px-6 pb-8 pt-6 text-white shadow-2xl " + (isAr ? "left-0" : "right-0")}>
              <div className="mb-7 flex items-center justify-between border-b border-white/20 pb-5">
                <span className="text-xl font-light tracking-[.22em]">LEVEL</span>
                <button type="button" onClick={() => setMenuOpen(false)} aria-label={isAr ? "إغلاق" : "Close"} className="flex h-10 w-10 items-center justify-center text-3xl font-light text-white/80">×</button>
              </div>
              <p className="mb-3 text-xs font-semibold tracking-[.2em] text-[#B9A98F]">{isAr ? "الأقسام" : "CATEGORIES"}</p>
              <div className="divide-y divide-white/10">
                {categoryOptions.map(([key, label]) => <button key={key} type="button" onClick={() => { setFilter(key); setFavoritesOnly(false); setMenuOpen(false); document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" }); }} className="block w-full py-4 text-start text-lg font-light text-white/85 transition hover:text-[#d7c29b]">{label}</button>)}
              </div>
              <div className="my-5 border-t border-white/20" />
              <button type="button" onClick={() => { setFilter("all"); setFavoritesOnly(true); setMenuOpen(false); document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" }); }} className="flex w-full items-center justify-between py-4 text-start text-lg font-light text-white/85 hover:text-[#d7c29b]"><span>♡ {isAr ? "المفضلة" : "Wishlist"}</span><span className="text-sm text-[#B9A98F]">{favoriteIds.length}</span></button>
              <a href="/track-order" onClick={() => setMenuOpen(false)} className="block py-4 text-lg font-light text-white/85 hover:text-[#d7c29b]">{isAr ? "تابع طلبك" : "Track your order"}</a>
            </aside>
          </>}
        </div>
      </header>

      <section className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[#3b3027]">
        {heroImage ? <img src={heroImage} alt="Level Women Wear collection" onLoad={() => setHeroReady(true)} className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${heroReady ? "opacity-100" : "opacity-0"}`} /> : <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,#b9a58e_0%,#756452_42%,#302820_100%)]" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
        <div className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-7xl items-end px-5 pb-14 pt-20 md:items-center md:px-10 md:pb-20">
          <div className={`max-w-2xl text-white transition-opacity duration-1000 ease-in-out ${heroReady ? "opacity-100" : "opacity-0"}`}>
            <p className="mb-5 inline-flex rounded-full border border-white/45 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[.24em] backdrop-blur-sm">LEVEL WOMEN WEAR</p>
            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.35] drop-shadow-md sm:text-5xl md:text-7xl">{isAr ? heroCopies[heroCopyIndex].arTitle : heroCopies[heroCopyIndex].enTitle}</h1>
            <p className="mt-4 max-w-lg text-base leading-8 text-white/90 drop-shadow sm:text-lg">{isAr ? heroCopies[heroCopyIndex].arTagline : heroCopies[heroCopyIndex].enTagline}</p>
            <a href="#collection" className="mt-8 inline-flex rounded-full bg-white px-7 py-3.5 font-semibold text-[#1E1E1E] transition hover:bg-[#e8d8bd]">{t.collection}<span className="ms-3" aria-hidden="true">←</span></a>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-5 left-1/2 h-1 w-16 -translate-x-1/2 rounded-full bg-white/65 md:hidden" />
      </section>

      <section id="collection" className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm tracking-[.2em] text-[#9B741C]">THE COLLECTION</p><h2 className="mt-2 text-3xl font-semibold">{t.collection}</h2></div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map(product => <article key={product.id} className="group overflow-hidden rounded-2xl border border-[#e9e0d5] bg-white shadow-[0_8px_30px_rgba(54,42,25,.04)]">
            <div className="relative bg-[#F2ECE4]">
              <button type="button" onClick={() => toggleFavorite(product.id)} aria-label={favoriteIds.includes(product.id) ? t.saved : t.saveFavorite} title={favoriteIds.includes(product.id) ? t.saved : t.saveFavorite} className={`absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-2xl shadow-md transition ${favoriteIds.includes(product.id) ? "text-red-600" : "text-[#82776b]"}`}>
                {favoriteIds.includes(product.id) ? "♥" : "♡"}
              </button>
              {product.images.length ? <div>
                <div className="relative h-[290px] w-full overflow-hidden touch-pan-y select-none" onTouchStart={event => { touchStartX.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={event => { const start = touchStartX.current; const end = event.changedTouches[0]?.clientX; touchStartX.current = null; if (start === null || end === undefined || Math.abs(end - start) < 40 || product.images.length < 2) return; setImageIndexes(old => { const current = old[product.id] || 0; const logical = current < 0 ? product.images.length - 1 : current >= product.images.length ? 0 : current; return { ...old, [product.id]: end < start ? (logical === product.images.length - 1 ? product.images.length : logical + 1) : (logical === 0 ? -1 : logical - 1) }; }); }}>
                  {loopImages(product.images).map((src, index) => <img key={src + index} src={src} alt={isAr ? product.nameAr : product.nameEn} onTransitionEnd={() => { const current = imageIndexes[product.id] || 0; if ((current === product.images.length && index === product.images.length + 1) || (current === -1 && index === 0)) { setImageReset(old => ({ ...old, [product.id]: true })); setImageIndexes(old => ({ ...old, [product.id]: current === -1 ? product.images.length - 1 : 0 })); requestAnimationFrame(() => requestAnimationFrame(() => setImageReset(old => ({ ...old, [product.id]: false })))); } }} style={{ transform: product.images.length === 1 ? "translateX(0%)" : `translateX(${(index - ((imageIndexes[product.id] || 0) + 1)) * 100}%)` }} className={`absolute inset-0 h-full w-full object-cover ${imageReset[product.id] ? "transition-none" : "transition-transform duration-500 ease-in-out"}`} />)}
                  {product.images.length > 1 && <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-xs text-white">{((imageIndexes[product.id] || 0) + product.images.length) % product.images.length + 1} / {product.images.length}</span>}
                </div>
                {product.images.length > 1 && <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-3 py-3" aria-label={isAr ? "صور المنتج" : "Product images"}>
                  {product.images.map((src, index) => <button key={src + index} type="button" onClick={() => setImageIndexes(old => ({ ...old, [product.id]: index }))} aria-label={isAr ? `الصورة ${index + 1}` : `Image ${index + 1}`} className={`h-16 w-14 shrink-0 snap-start overflow-hidden rounded-lg border-2 transition ${index === (imageIndexes[product.id] || 0) ? "border-[#B8860B]" : "border-transparent"}`}>
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>)}
                </div>}
              </div> : <div className="flex h-[330px] items-center justify-center bg-[#E9DFD2] text-3xl font-black tracking-[.2em] text-[#9B8B78]">LEVEL</div>}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold">{isAr ? product.nameAr : product.nameEn}</h3>
              <p className="mt-2 text-sm text-[#8A8176]">{product.price && product.price > 0 ? `${product.price.toLocaleString("ar-EG")} ج.م` : t.unknown}</p>
              <a href={`/product/${encodeURIComponent(product.id)}`} className="mt-5 block w-full rounded-full bg-[#1E1E1E] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#B8860B]">{isAr ? "عرض تفاصيل المنتج" : "View product details"}</a>
            </div>
          </article>)}
        </div>
        {productsLoading && <p className="py-16 text-center text-[#82776b]">جارٍ تحميل المنتجات…</p>}
        {!productsLoading && visibleProducts.length===0 && <p className="py-16 text-center text-[#82776b]">{favoritesOnly ? (isAr ? "لسه ما ضفتيش منتجات للمفضلة." : "You have not added any favorites yet.") : t.empty}</p>}
      </section>

      <section className="bg-[#F2ECE4]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 md:px-8">
          <div><p className="text-sm tracking-[.2em] text-[#9B741C]">A BETTER WAY TO SHOP</p><h2 className="mt-3 text-3xl font-semibold">{t.benefitTitle}</h2><p className="mt-5 max-w-xl leading-8 text-[#655d54]">{t.benefit}</p></div>
          <div className="rounded-2xl bg-[#FAF8F5] p-7">
            <h3 className="text-xl font-semibold">{t.location}</h3><p className="mt-4 leading-8">{t.address}</p>
            <p className="mt-3 font-semibold" dir="ltr">01004151517</p>
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-[#1E1E1E] px-6 py-3 text-white">{t.whatsapp}</a>
          </div>
        </div>
      </section>

      <footer className="px-4 py-8 text-center text-sm text-[#887e72]">LEVEL WOMEN WEAR · {ADDRESS}</footer>

      {selected && <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-5" onMouseDown={e => {if(e.target===e.currentTarget){setSelected(null);setDone(null);}}}>
        <section className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-[#FAF8F5] p-6 sm:rounded-3xl">
          <div className="flex items-center justify-between"><h2 className="text-2xl font-semibold">{done ? t.success : t.formTitle}</h2><button onClick={() => {setSelected(null);setDone(null);}} className="rounded-full p-2 text-xl">×</button></div>
          {!done && selected.images.length > 0 && <div className="relative mt-5 overflow-hidden rounded-2xl bg-[#F2ECE4]">
            <div className="relative h-[280px] w-full">
              {loopImages(selected.images).map((src, index) => <img key={src + index} src={src} alt={selected.nameAr} onTransitionEnd={() => { if ((selectedImageIndex === selected.images.length && index === selected.images.length + 1) || (selectedImageIndex === -1 && index === 0)) { setSelectedImageReset(true); setSelectedImageIndex(selectedImageIndex === -1 ? selected.images.length - 1 : 0); requestAnimationFrame(() => requestAnimationFrame(() => setSelectedImageReset(false))); } }} style={{ transform: selected.images.length === 1 ? "translateX(0%)" : `translateX(${(index - (selectedImageIndex + 1)) * 100}%)` }} className={`absolute inset-0 h-full w-full object-contain ${selectedImageReset ? "transition-none" : "transition-transform duration-500 ease-in-out"}`} />)}
              {selected.images.length > 1 && <>
                <button type="button" aria-label="Previous image" onClick={() => setSelectedImageIndex(index => index < 0 ? selected.images.length - 1 : index >= selected.images.length ? 0 : index === 0 ? -1 : index - 1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 px-3 py-2 text-xl text-white">‹</button>
                <button type="button" aria-label="Next image" onClick={() => setSelectedImageIndex(index => index < 0 ? selected.images.length - 1 : index >= selected.images.length ? 0 : index === selected.images.length - 1 ? selected.images.length : index + 1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 px-3 py-2 text-xl text-white">›</button>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-xs text-white">{((selectedImageIndex + selected.images.length) % selected.images.length) + 1} / {selected.images.length}</span>
              </>}
            </div>
          </div>}
          {done ? <div className="mt-6">
            <p className="rounded-xl bg-[#F2ECE4] p-4">{t.orderId}: <b dir="ltr">{done.id}</b></p>
            <h3 className="mt-5 font-semibold">{t.summary}</h3><p className="mt-3 leading-8">{done.product}<br/>{t.customer}: {done.name}<br/>{t.phone}: {done.phone}<br/>{t.area}: {done.address}<br/>{t.color}: {done.color} · {t.size}: {done.size}<br/>{t.priceLine}</p>
            <button onClick={() => forwardWhatsApp(done)} className="mt-6 w-full rounded-full bg-[#1E1E1E] px-5 py-3 text-white">{t.forward}</button>
          </div> : <form onSubmit={submitOrder} className="mt-6 space-y-4">
            <p className="rounded-xl bg-[#F2ECE4] p-3">{isAr ? selected.nameAr : selected.nameEn} · {selected.price && selected.price > 0 ? `${selected.price.toLocaleString("ar-EG")} ج.م` : t.unknown}</p>
            <label className="block text-sm">{t.customer}<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="mt-1 w-full rounded-xl border border-[#ded4c8] bg-white p-3"/></label>
            <label className="block text-sm">{t.phone}<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="mt-1 w-full rounded-xl border border-[#ded4c8] bg-white p-3"/></label>
            <label className="block text-sm">{t.area}<textarea required value={form.address} onChange={e=>setForm({...form,address:e.target.value})} className="mt-1 w-full rounded-xl border border-[#ded4c8] bg-white p-3"/></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">{t.color}<select value={form.color} onChange={e=>setForm({...form,color:e.target.value})} className="mt-1 w-full rounded-xl border border-[#ded4c8] bg-white p-3">{(selected.colors.length ? selected.colors : ["غير محدد"]).map(c=><option key={c}>{c}</option>)}</select></label>
              <label className="block text-sm">{t.size}<select value={form.size} onChange={e=>setForm({...form,size:e.target.value})} className="mt-1 w-full rounded-xl border border-[#ded4c8] bg-white p-3">{(selected.sizes.length ? selected.sizes : ["غير محدد"]).map(s=><option key={s}>{s}</option>)}</select></label>
            </div>
            <label className="block text-sm">{t.notes}<textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} className="mt-1 w-full rounded-xl border border-[#ded4c8] bg-white p-3"/></label>
            <p className="text-sm text-[#82776b]">{t.unknown}</p>
            <div className="flex gap-3"><button type="button" onClick={()=>setSelected(null)} className="flex-1 rounded-full border border-[#d7cbbb] py-3">{t.cancel}</button><button disabled={busy} className="flex-1 rounded-full bg-[#1E1E1E] py-3 text-white disabled:opacity-50">{busy ? "…" : t.submit}</button></div>
          </form>}
        </section>
      </div>}

    </main>
  );
}