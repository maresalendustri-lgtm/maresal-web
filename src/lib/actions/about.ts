"use server";

import { revalidatePath } from "next/cache";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth";
import type { AboutContent } from "@/types/about";

const DEFAULT_MILESTONES = [
  { year: "01", title: "Talep & Analiz", description: "Alaşım, temper, ölçü, tolerans ve adet gereksinimlerinizi birlikte netleştiriyoruz." },
  { year: "02", title: "Malzeme Tahsisi", description: "Sertifikalı stoktan, döküm numarası kayıtlı malzemeyi siparişinize ayırıyoruz." },
  { year: "03", title: "Hassas Kesim", description: "Plaka, çubuk ve profilleri dik, paralel ve çapaksız olarak istenen ölçüde kesiyoruz." },
  { year: "04", title: "Kalite Kontrol", description: "Görsel kontrol, boyutsal ölçüm ve gerektiğinde sertlik ve iletkenlik doğrulaması yapıyoruz." },
  { year: "05", title: "Sertifika & Markalama", description: "Her parçaya lot numarası ve etiket; EN 10204 3.1 belge seti hazırlanır." },
  { year: "06", title: "Teslimat", description: "Korumalı ambalajla, planlı ve zamanında sevkiyat." },
];

const DEFAULT_CONTENT: AboutContent = {
  hero_title: "Gücü Hassasiyetle Şekillendiriyoruz",
  hero_subtitle:
    "Mühendislik, alüminyum, geri dönüşüm ve yazılım alanlarında savunma ve havacılık sanayiine güçlü malzeme, güvenilir ortaklık.",
  hero_image: "https://images.pexels.com/photos/1381938/pexels-photo-1381938.jpeg?auto=compress&cs=tinysrgb&w=1920",
  company_description:
    "Mareşal Endüstri; savunma ve havacılık sanayiinin ihtiyaç duyduğu yüksek mukavemetli alüminyum alaşımlarını sertifikalı, izlenebilir ve kullanıma hazır ölçülerde tedarik etmek amacıyla kurulmuş bir alüminyum servis merkezi ve mühendislik şirketidir. Levha, çubuk, boru ve profil ürünlerini hassas kesim hizmetleriyle birleştirerek müşterilerimizin tedarik süresini kısaltıyor, malzeme firesini ve stok maliyetini azaltıyoruz. Ankara İvedik OSB'deki depomuzdan, savunma projelerinin gerektirdiği disiplinle çalışıyor; mühendislik danışmanlığı, metal geri dönüşüm ve endüstriyel yazılım çözümleriyle müşterilerimize uçtan uca destek veriyoruz.",
  mission:
    "Savunma ve havacılık sanayiine doğru alaşımı, doğru temperde ve doğru ölçüde; sertifikalı, izlenebilir ve zamanında ulaştırmak. Mühendislik bilgimiz, geri dönüşüm ve yazılım yetkinliklerimizle müşterilerimizin üretim süreçlerini kısaltmak ve maliyetlerini düşürmek.",
  vision:
    "Türkiye'nin savunma ve havacılık sanayiinde malzeme ve mühendislik denince ilk akla gelen, sürdürülebilir ve dijital çözümler sunan güvenilir çözüm ortağı olmak.",
  stats: [
    { label: "İş Kolu", value: "4" },
    { label: "Alaşım Türü", value: "7" },
    { label: "mm'ye Kadar Çubuk Çapı", value: "Ø 500" },
    { label: "mm'ye Kadar Plaka", value: "200" },
  ],
  values_list: [
    {
      title: "Sertifikalı Malzeme",
      description: "Her ürün, üretici sertifikası (EN 10204 3.1) ile teslim edilir; alaşım ve temper bilgisi belgelidir.",
    },
    {
      title: "Hassas Kesim",
      description: "Plaka, çubuk ve profiller istediğiniz ölçüde; işlemeye hazır bloklar halinde teslim.",
    },
    {
      title: "Tam İzlenebilirlik",
      description: "Döküm ve lot numarası, üreticiden parçanıza kadar her aşamada kayıt altındadır.",
    },
    {
      title: "Mühendislik Desteği",
      description: "Makine mühendisliği altyapımızla malzeme seçimi, tasarım ve üretim süreçlerinde teknik danışmanlık.",
    },
    {
      title: "Sürdürülebilirlik",
      description: "Alüminyum ve metal hurdanın geri kazanımıyla kaynakları ekonomiye yeniden kazandırıyoruz.",
    },
    {
      title: "Dijital Çözümler",
      description: "Stok, sipariş ve üretim takibini kolaylaştıran, işletmeye özel yazılımlar geliştiriyoruz.",
    },
  ],
  milestones: DEFAULT_MILESTONES,
  certifications: [
    {
      name: "EN 10204 3.1",
      description: "Tüm ürünlerimiz, kimyasal ve mekanik değerleri içeren üretici muayene sertifikasıyla teslim edilir.",
    },
    {
      name: "ASTM B209 · EN 485",
      description: "Levha ve plakalarda uluslararası malzeme standartlarına uygun stok.",
    },
    {
      name: "ASTM B211 · EN 754 / 755",
      description: "Çekme ve ekstrüde çubuk, boru ve profillerde standartlara uygun ölçü ve toleranslar.",
    },
    {
      name: "MIL-DTL-46027 · 46063 · 46192",
      description: "Zırh sınıfı alüminyum plakalarda askeri standartlara uygun tedarik.",
    },
  ],
  team_members: [],
};

export async function getAboutContent(): Promise<AboutContent> {
  const supabase = createAdminSupabase();
  if (!supabase) return DEFAULT_CONTENT;
  const { data, error } = await supabase
    .from("about_content")
    .select("content")
    .eq("id", 1)
    .single();

  if (error || !data?.content) return DEFAULT_CONTENT;

  const parsed = data.content as Partial<AboutContent>;
  const merged = { ...DEFAULT_CONTENT, ...parsed };
  if (!merged.milestones?.length) merged.milestones = DEFAULT_MILESTONES;
  return merged;
}

export async function updateAboutContent(
  content: AboutContent
): Promise<void> {
  await requireAdmin();
  const supabase = createAdminSupabase();
  if (!supabase) throw new Error("Supabase is not configured");

  const { error } = await supabase
    .from("about_content")
    .upsert(
      { id: 1, content },
      { onConflict: "id" }
    );

  if (error) throw new Error(`Kaydetme hatası: ${error.message}`);

  revalidatePath("/hakkimizda");
  revalidatePath("/admin/hakkimizda");
}

const BUCKET = "site-content";

async function ensureBucket(supabase: NonNullable<ReturnType<typeof createAdminSupabase>>) {
  const { data } = await supabase.storage.getBucket(BUCKET);
  if (!data) {
    await supabase.storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: 10 * 1024 * 1024,
    });
  }
}

export async function uploadAboutImage(formData: FormData): Promise<string> {
  await requireAdmin();
  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) throw new Error("Dosya seçilmedi.");

  if (file.size > 5 * 1024 * 1024)
    throw new Error("Dosya boyutu 5MB'dan büyük olamaz.");

  const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowed.includes(file.type))
    throw new Error("Sadece JPEG, PNG, WebP ve GIF formatları desteklenir.");

  const supabase = createAdminSupabase();
  if (!supabase) throw new Error("Supabase is not configured");
  await ensureBucket(supabase);

  const ext = file.name.split(".").pop() || "jpg";
  const fileName = `about/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(fileName, buffer, { contentType: file.type, upsert: false });

  if (error) throw new Error(`Yükleme hatası: ${error.message}`);

  const { data: urlData } = supabase.storage
    .from(BUCKET)
    .getPublicUrl(fileName);

  return urlData.publicUrl;
}
