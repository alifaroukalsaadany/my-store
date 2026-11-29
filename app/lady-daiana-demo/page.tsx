"use client";

import { useState } from "react";

const categories = ["الكل", "فساتين", "كاجوال", "أطقم", "إطلالات خاصة"];
const products = [
  { name: "فستان سهرة أنيق", category: "فساتين", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85", note: "تصميم توضيحي" },
  { name: "إطلالة يومية", category: "كاجوال", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85", note: "تصميم توضيحي" },
  { name: "طقم عصري", category: "أطقم", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85", note: "تصميم توضيحي" },
  { name: "إطلالة مميزة", category: "إطلالات خاصة", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85", note: "تصميم توضيحي" },
];

function Arrow() {
  return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function LadyDaianaDemo() {
  const [active, setActive] = useState("الكل");
  const shown = active === "الكل" ? products : products.filter((item) => item.category === active);

  return (
    <main dir="rtl" className="min-h-screen bg-[#faf7f2] text-[#29241f]">
      <div className="bg-[#29241f] px-4 py-2 text-center text-[11px] tracking-[.16em] text-[#f4e9dc] sm:text-xs">
        LADY DAIANA · FASHION CONCEPT
      </div>
      <header className="sticky top-0 z-30 border-b border-[#e9dfd4] bg-[#faf7f2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
          <a href="#home" className="text-[22px] font-semibold tracking-[.12em] text-[#382d27]" dir="ltr">LADY <span className="font-light text-[#a77c61]">DAIANA</span></a>
          <nav className="hidden items-center gap-8 text-sm text-[#62564d] md:flex">
            <a href="#home" className="transition hover:text-[#a77c61]">الرئيسية</a>
            <a href="#collection" className="transition hover:text-[#a77c61]">المجموعة</a>
            <a href="#story" className="transition hover:text-[#a77c61]">عن البراند</a>
            <a href="#contact" className="transition hover:text-[#a77c61]">تواصلي معنا</a>
          </nav>
          <a href="#collection" className="border border-[#9d765e] px-4 py-2 text-xs font-semibold text-[#6f4e3c] transition hover:bg-[#9d765e] hover:text-white sm:text-sm">اكتشفي المجموعة</a>
        </div>
      </header>

      <section id="home" className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-20 bg-[#e9dfd4]" />
        <div className="mx-auto grid min-h-[590px] max-w-7xl items-center gap-8 px-5 py-12 md:grid-cols-[.9fr_1.1fr] md:px-10 md:py-16">
          <div className="order-2 max-w-xl md:order-1">
            <p className="mb-5 text-xs font-semibold tracking-[.25em] text-[#9b7258]">ELEGANCE IN EVERY DETAIL</p>
            <h1 className="text-4xl font-light leading-[1.45] text-[#302720] sm:text-5xl lg:text-6xl">أناقتكِ تبدأ من <span className="font-semibold text-[#986e54]">تفاصيلكِ</span></h1>
            <p className="mt-6 max-w-md text-base leading-8 text-[#6e6258]">اكتشفي اختيارات أنيقة صُممت لترافقكِ في كل لحظة، من الإطلالة اليومية إلى المناسبات الخاصة.</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#collection" className="inline-flex items-center gap-3 bg-[#342a24] px-7 py-3.5 text-sm text-white transition hover:bg-[#76543f]">تسوقي المجموعة <Arrow /></a>
              <a href="#story" className="text-sm text-[#6e6258] underline decoration-[#b99b84] underline-offset-8">اكتشفي حكاية البراند</a>
            </div>
            <div className="mt-12 flex gap-8 border-t border-[#cdbdaf] pt-6 text-xs text-[#78685c]">
              <div><span className="mb-1 block text-xl font-light text-[#49382d]">01</span>اختيارات أنيقة</div>
              <div><span className="mb-1 block text-xl font-light text-[#49382d]">02</span>تجربة تسوق سهلة</div>
              <div><span className="mb-1 block text-xl font-light text-[#49382d]">03</span>تفاصيل تليق بكِ</div>
            </div>
          </div>
          <div className="order-1 relative mx-auto w-full max-w-[560px] md:order-2">
            <div className="absolute -right-4 -top-4 h-28 w-28 border border-[#b9957b] sm:-right-7 sm:-top-7 sm:h-40 sm:w-40" />
            <div className="relative h-[390px] overflow-hidden sm:h-[500px]">
              <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=90" alt="إطلالة أزياء نسائية توضيحية" className="h-full w-full object-cover object-center" />
              <div className="absolute bottom-5 right-5 bg-[#faf7f2]/90 px-5 py-4 backdrop-blur">
                <p className="text-[10px] tracking-[.2em] text-[#9b7258]">THE NEW EDIT</p>
                <p className="mt-1 text-lg font-medium">اختاري إطلالتكِ</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden h-28 w-28 border border-[#b9957b] sm:block" />
          </div>
        </div>
      </section>

      <section className="border-y border-[#e8ded3] bg-[#f3eee8]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-7 text-center sm:grid-cols-4 lg:px-10">
          {[["تشكيلات متنوعة","COLLECTIONS"],["تفاصيل مختارة","CURATED DETAILS"],["تجربة سهلة","EASY SHOPPING"],["أناقة كل يوم","EVERYDAY STYLE"]].map(([ar,en]) => <div key={en}><p className="text-sm font-medium">{ar}</p><p className="mt-1 text-[9px] tracking-[.2em] text-[#9b7258]">{en}</p></div>)}
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-7xl px-5 py-20 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="text-[10px] font-semibold tracking-[.24em] text-[#a77c61]">DISCOVER YOUR STYLE</p><h2 className="mt-3 text-3xl font-light sm:text-4xl">اختاري إطلالتكِ القادمة</h2><p className="mt-3 text-sm text-[#82766b]">نماذج توضيحية لطريقة عرض منتجات البراند على المتجر.</p></div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => <button key={category} type="button" onClick={() => setActive(category)} className={`border px-4 py-2 text-xs transition ${active === category ? "border-[#3a2d25] bg-[#3a2d25] text-white" : "border-[#d8c9bb] text-[#6e6258] hover:border-[#9b7258]"}`}>{category}</button>)}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-7 md:grid-cols-4">
          {shown.map((product, index) => <article key={product.name} className="group">
            <a href="#contact" className="relative block aspect-[3/4] overflow-hidden bg-[#e9dfd4]">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
              <span className="absolute right-3 top-3 bg-[#faf7f2]/90 px-3 py-1 text-[10px] text-[#6e6258]">{product.category}</span>
              <span className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#faf7f2] text-[#49382d]"><Arrow /></span>
            </a>
            <div className="flex items-start justify-between gap-2 pt-4"><div><h3 className="text-sm font-medium sm:text-base">{product.name}</h3><p className="mt-1 text-[11px] text-[#9b7258]">{product.note}</p></div><span className="whitespace-nowrap text-[10px] text-[#89796d]">تفاصيل القطعة</span></div>
          </article>)}
        </div>
      </section>

      <section id="story" className="bg-[#332922] text-[#f8f2eb]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:px-10 md:py-20">
          <div className="max-w-lg"><p className="text-[10px] tracking-[.25em] text-[#c7a78e]">THE BRAND STORY</p><h2 className="mt-4 text-3xl font-light leading-relaxed sm:text-4xl">أسلوب يعكس شخصيتكِ… في كل تفصيلة</h2><p className="mt-5 text-sm leading-8 text-[#d4c8bd]">مساحة مخصصة لحكاية Lady Daiana، ورؤية البراند، والتفاصيل التي تميّز مجموعاته. يمكن استبدال هذا النص بمحتوى البراند الحقيقي بعد اعتماد المشروع.</p><a href="#contact" className="mt-8 inline-flex items-center gap-3 border border-[#b99b84] px-6 py-3 text-sm transition hover:bg-[#f8f2eb] hover:text-[#332922]">تواصلي معنا <Arrow /></a></div>
          <div className="grid grid-cols-2 gap-4"><img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=85" alt="أزياء نسائية توضيحية" className="mt-10 h-64 w-full object-cover sm:h-80" /><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=85" alt="تفاصيل أزياء توضيحية" className="h-64 w-full object-cover sm:h-80" /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-3">
          {[["اختاري بسهولة","تصفحي المجموعات والتصنيفات من مكان واحد."],["تفاصيل أوضح","شاهدي صور القطع والمعلومات الأساسية بوضوح."],["تواصلي مباشرة","وصلي لفريق البراند بسهولة للاستفسار والطلب."]].map(([title,body],i) => <div key={title} className="border border-[#e5dacf] bg-white/60 p-6"><span className="text-xs tracking-[.2em] text-[#a77c61]">0{i+1}</span><h3 className="mt-4 text-lg">{title}</h3><p className="mt-2 text-sm leading-7 text-[#82766b]">{body}</p></div>)}
        </div>
      </section>

      <section id="contact" className="bg-[#e9dfd4] px-5 py-16 text-center">
        <p className="text-[10px] tracking-[.24em] text-[#9b7258]">LET’S CONNECT</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-light leading-relaxed sm:text-4xl">إطلالتكِ المفضلة تبدأ من هنا</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#76685c]">هذه واجهة عرض تجريبية. بعد اعتماد التصميم يمكن ربطها بمنتجات البراند الحقيقية ووسائل التواصل والطلبات.</p>
        <a href="mailto:hello@example.com?subject=Lady%20Daiana%20website%20demo" className="mt-7 inline-flex items-center gap-3 bg-[#342a24] px-8 py-3.5 text-sm text-white transition hover:bg-[#76543f]">ناقشي تصميم متجركِ <Arrow /></a>
        <p className="mt-5 text-[10px] text-[#89796d]">صور المنتجات والنصوص الحالية لأغراض العرض فقط.</p>
      </section>
      <footer className="bg-[#29241f] px-5 py-6 text-center text-[10px] tracking-[.16em] text-[#d6c8bb]">LADY DAIANA · CONCEPT STORE DESIGN</footer>
    </main>
  );
}
