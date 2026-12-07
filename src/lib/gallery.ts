/**
 * Shared gallery images.
 * Default set; the live gallery is edited in /admin/galeri (Supabase gallery_images).
 */
export type GalleryImage = {
  url: string;
  alt: string;
  cat: string;
  span?: "normal" | "wide" | "tall";
};

export const GALLERY_IMAGES: GalleryImage[] = [
  { url: "/images/products/hero-stack.webp", alt: "Sertifikalı alüminyum levha, plaka ve çubuk stoğu", cat: "Alüminyum", span: "wide" },
  { url: "https://images.pexels.com/photos/20423571/pexels-photo-20423571.jpeg?auto=compress&cs=tinysrgb&w=1200", alt: "Alüminyum hurda geri kazanımı", cat: "Geri Dönüşüm", span: "tall" },
  { url: "https://images.pexels.com/photos/1145434/pexels-photo-1145434.jpeg?auto=compress&cs=tinysrgb&w=1200", alt: "Hassas metal kesim", cat: "Kesim & İşleme", span: "normal" },
  { url: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85", alt: "Teknik çizim ve mühendislik tasarımı", cat: "Mühendislik", span: "normal" },
  { url: "https://images.pexels.com/photos/1381938/pexels-photo-1381938.jpeg?auto=compress&cs=tinysrgb&w=1200", alt: "Alüminyum boru ve profiller", cat: "Alüminyum", span: "wide" },
  { url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=85", alt: "Endüstriyel yazılım geliştirme", cat: "Yazılım", span: "normal" },
  { url: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&q=85", alt: "Yüzey işleme ve taşlama", cat: "Kesim & İşleme", span: "tall" },
  { url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=85", alt: "Ar-Ge ve test laboratuvarı", cat: "Mühendislik", span: "normal" },
  { url: "https://images.pexels.com/photos/10628555/pexels-photo-10628555.jpeg?auto=compress&cs=tinysrgb&w=1200", alt: "Metal hurda toplama ve ayrıştırma", cat: "Geri Dönüşüm", span: "normal" },
  { url: "https://images.pexels.com/photos/2271100/pexels-photo-2271100.jpeg?auto=compress&cs=tinysrgb&w=1200", alt: "Alüminyum levha yüzeyi", cat: "Alüminyum", span: "normal" },
  { url: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=85", alt: "Kaynaklı imalat", cat: "Kesim & İşleme", span: "wide" },
  { url: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=1200&q=85", alt: "Makine ve mekanizma tasarımı", cat: "Mühendislik", span: "normal" },
  { url: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=85", alt: "Havacılık uygulamaları için alüminyum", cat: "Alüminyum", span: "normal" },
  { url: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&q=85", alt: "Yazılım ve otomasyon", cat: "Yazılım", span: "normal" },
];

export const GALLERY_CATEGORIES = ["Tümü", "Alüminyum", "Kesim & İşleme", "Mühendislik", "Geri Dönüşüm", "Yazılım"] as const;
