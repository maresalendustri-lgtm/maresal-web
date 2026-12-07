import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Ruler, ScanBarcode, Truck, FileDown, ArrowRight } from "lucide-react";

const PRODUCTS = [
  {
    img: "/images/products/plates.webp",
    title: "Levha & Plakalar",
    en: "Plates & Sheets",
    spec: "0,5 – 200 mm",
    alloys: "2024 · 5083 · 6061 · 6082 · 7050 · 7075",
    desc: "Gerdirilerek gerilimi giderilmiş, yüksek boyutsal kararlılığa sahip plakalar; zırh sınıfı plakalar dahil.",
  },
  {
    img: "/images/products/bars.webp",
    title: "Çubuklar",
    en: "Round, Hex, Square & Flat Bars",
    spec: "Ø 6 – 500 mm",
    alloys: "2024 · 6061 · 6082 · 7075",
    desc: "Yuvarlak, altıgen, kare ve lama çubuklar; CNC işleme için homojen yapı ve dar toleranslar.",
  },
  {
    img: "/images/products/tubes.webp",
    title: "Borular & Profiller",
    en: "Tubes, Profiles & Extrusions",
    spec: "Ø 10 – 300 mm",
    alloys: "2024 · 6061 · 6063 · 6082 · 7075",
    desc: "Boru, kutu profil, köşebent, U, T ve I profiller ile çizime özel ekstrüzyonlar.",
  },
  {
    img: "/images/products/cast-plate.webp",
    title: "Döküm Takım Plakaları",
    en: "Cast Tooling Plates",
    spec: "Her iki yüzü frezelenmiş",
    alloys: "Fikstür · aparat · kalıp",
    desc: "Gerilimsiz, ölçü kararlılığı yüksek plakalar; fikstür, aparat ve vakum tablaları için ideal.",
  },
];

const FEATURES = [
  { icon: ShieldCheck, title: "Sertifikalı Malzeme", desc: "Her üründe EN 10204 3.1 üretici sertifikası" },
  { icon: Ruler, title: "Hassas Kesim", desc: "Plaka, çubuk ve profiller istediğiniz ölçüde" },
  { icon: ScanBarcode, title: "Tam İzlenebilirlik", desc: "Döküm ve lot numarası her parçaya aktarılır" },
  { icon: Truck, title: "Hızlı Teslimat", desc: "Ankara İvedik OSB deposundan Türkiye geneline" },
];

const SECTORS = [
  "Kara Araçları & Zırhlı Platformlar",
  "Füze, Roket & Mühimmat",
  "Havacılık & İHA",
  "Deniz Platformları",
  "Savunma Elektroniği & Radar",
  "Silah Sistemleri",
];

export default function HomeProducts() {
  return (
    <section className="hp" aria-labelledby="hp-title">
      <div className="hp__inner">
        <div className="hp__head">
          <span className="hp__label">Ürün Gruplarımız</span>
          <h2 id="hp-title" className="hp__title">
            Doğru alaşım, doğru temper, <span>doğru ölçü.</span>
          </h2>
          <p className="hp__lead">
            Tüm ürünler sertifikalı stoktan, istenen ölçüde kesilerek teslim edilir. Savunma ve
            havacılık projelerinin gerektirdiği disiplinle çalışıyoruz.
          </p>
        </div>

        <div className="hp__grid">
          {PRODUCTS.map((p) => (
            <article key={p.title} className="hp__card">
              <div className="hp__img">
                <Image src={p.img} alt={`${p.title} – Mareşal alüminyum`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
              </div>
              <div className="hp__body">
                <span className="hp__spec">{p.spec}</span>
                <h3 className="hp__name">{p.title}</h3>
                <span className="hp__en">{p.en}</span>
                <p className="hp__desc">{p.desc}</p>
                <span className="hp__alloys">{p.alloys}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="hp__features">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="hp__feature">
              <span className="hp__feature-ic"><Icon size={20} /></span>
              <div>
                <strong>{title}</strong>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="hp__sectors">
          <span className="hp__sectors-label">Hizmet verdiğimiz sektörler</span>
          <ul>
            {SECTORS.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>

        <div className="hp__ctas">
          <a href="/katalog/MARESAL_Urun_Katalogu.pdf" target="_blank" rel="noopener" className="hp__btn hp__btn--primary">
            <FileDown size={17} /> Ürün Kataloğunu İndir
          </a>
          <Link href="/iletisim" className="hp__btn">
            Fiyat Teklifi İsteyin <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <style>{`
        .hp { padding: 6.5rem 2rem; background:
          radial-gradient(ellipse at 50% 0%, rgba(31,78,140,.22), transparent 60%),
          linear-gradient(180deg, var(--color-bg) 0%, #0a1627 100%); }
        .hp__inner { max-width: 1280px; margin: 0 auto; }
        .hp__head { text-align: center; max-width: 760px; margin: 0 auto 3.5rem; }
        .hp__label { display: inline-block; font-size: .7rem; font-weight: 700; letter-spacing: .24em; text-transform: uppercase;
          color: var(--color-accent); padding: .35rem 1rem; border: 1px solid rgba(110,168,230,.3); border-radius: 999px; background: rgba(110,168,230,.08); }
        .hp__title { font-family: var(--font-display); font-size: clamp(1.9rem, 4vw, 3rem); font-weight: 700; line-height: 1.15;
          letter-spacing: -.02em; color: var(--color-text); margin: 1.2rem 0 1rem; }
        .hp__title span { background: var(--grad-accent); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .hp__lead { color: var(--color-text-muted); font-size: 1.05rem; line-height: 1.7; }
        .hp__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; }
        .hp__card { display: flex; flex-direction: column; border-radius: 18px; overflow: hidden; background: var(--color-surface);
          border: 1px solid rgba(255,255,255,.06); transition: transform .35s var(--ease), border-color .35s, box-shadow .35s; }
        .hp__card:hover { transform: translateY(-6px); border-color: rgba(110,168,230,.35); box-shadow: 0 24px 50px rgba(0,0,0,.45); }
        .hp__img { position: relative; aspect-ratio: 4 / 3; background: linear-gradient(180deg, #ffffff, #eef2f7); }
        .hp__img img { object-fit: contain; padding: 1rem; transition: transform .5s var(--ease); }
        .hp__card:hover .hp__img img { transform: scale(1.05); }
        .hp__body { padding: 1.3rem 1.3rem 1.5rem; display: flex; flex-direction: column; gap: .35rem; flex: 1; }
        .hp__spec { align-self: flex-start; font-size: .7rem; font-weight: 700; letter-spacing: .06em; color: #cfe2f7;
          background: rgba(110,168,230,.14); padding: .2rem .6rem; border-radius: 6px; }
        .hp__name { font-family: var(--font-display); font-size: 1.15rem; font-weight: 700; color: var(--color-text); margin-top: .35rem; }
        .hp__en { font-size: .76rem; font-style: italic; color: var(--color-text-dim); }
        .hp__desc { font-size: .87rem; line-height: 1.6; color: var(--color-text-muted); margin: .4rem 0 .6rem; flex: 1; }
        .hp__alloys { font-size: .74rem; font-weight: 600; letter-spacing: .03em; color: #9fb6cf; border-top: 1px solid rgba(255,255,255,.06); padding-top: .8rem; }
        .hp__features { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-top: 2.5rem; }
        .hp__feature { display: flex; gap: .85rem; align-items: flex-start; padding: 1.2rem; border-radius: 14px;
          background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.06); }
        .hp__feature-ic { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 11px; flex-shrink: 0;
          background: linear-gradient(135deg, #1f4e8c, #0b2545); color: #dbe7f4; }
        .hp__feature strong { display: block; color: var(--color-text); font-size: .92rem; margin-bottom: .2rem; }
        .hp__feature p { font-size: .8rem; line-height: 1.5; color: var(--color-text-muted); }
        .hp__sectors { margin-top: 2.5rem; text-align: center; }
        .hp__sectors-label { font-size: .72rem; letter-spacing: .2em; text-transform: uppercase; color: var(--color-text-dim); }
        .hp__sectors ul { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; margin-top: 1rem; }
        .hp__sectors li { font-size: .82rem; color: var(--color-text-muted); padding: .45rem .95rem; border-radius: 999px;
          border: 1px solid rgba(255,255,255,.08); background: rgba(255,255,255,.02); }
        .hp__ctas { display: flex; flex-wrap: wrap; justify-content: center; gap: .8rem; margin-top: 3rem; }
        .hp__btn { display: inline-flex; align-items: center; gap: .5rem; padding: .9rem 1.6rem; border-radius: 999px; font-weight: 600; font-size: .92rem;
          border: 1px solid rgba(219,231,244,.25); color: var(--color-text); transition: transform .2s var(--ease), border-color .2s, box-shadow .2s; }
        .hp__btn:hover { transform: translateY(-2px); border-color: rgba(219,231,244,.6); }
        .hp__btn--primary { background: linear-gradient(135deg, #8fbcea, #dbe7f4); color: #07101d; border-color: transparent; }
        .hp__btn--primary:hover { box-shadow: 0 10px 30px rgba(110,168,230,.35); }
        @media (max-width: 1100px) { .hp__grid, .hp__features { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .hp { padding: 4.5rem 1.25rem; } .hp__grid, .hp__features { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
