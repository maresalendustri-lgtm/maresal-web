import Link from "next/link";

const BLOCKS = [
  {
    href: "/hakkimizda",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=85",
    label: "Biz Kimiz",
    title: "Gücü Hassasiyetle\nŞekillendiriyoruz",
    desc: "Ankara İvedik OSB merkezli Mareşal; savunma ve havacılık sanayiinin ihtiyaç duyduğu yüksek mukavemetli alüminyumu sertifikalı, izlenebilir ve kullanıma hazır ölçülerde tedarik eder.",
    cta: "Hakkımızda →",
    side: "left" as const,
  },
  {
    href: "/hizmetler",
    img: "https://images.pexels.com/photos/1145434/pexels-photo-1145434.jpeg?auto=compress&cs=tinysrgb&w=1920",
    label: "Ne Yapıyoruz",
    title: "Mühendislik · Alüminyum\nGeri Dönüşüm · Yazılım",
    desc: "Hassas plaka ve çubuk kesimi, yüzey frezeleme, su jeti, markalama ve paketleme. Malzemeyi yalnızca satmıyor, üretim hattınıza hazır hale getiriyoruz.",
    cta: "Hizmetlere Git →",
    side: "right" as const,
  },
  {
    href: "/galeri",
    img: "https://images.pexels.com/photos/1381938/pexels-photo-1381938.jpeg?auto=compress&cs=tinysrgb&w=1920",
    label: "Galeri",
    title: "Ürünlerimiz ve\nÇalışmalarımız",
    desc: "Alüminyum levha, çubuk, boru ve profil stoğumuzdan, kesim ve geri dönüşüm süreçlerimizden görüntüler.",
    cta: "Galeriyi Aç →",
    side: "left" as const,
  },
  {
    href: "/iletisim",
    img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&q=85",
    label: "Teklif Alın",
    title: "Projenizi\nKonuşalım",
    desc: "Alaşım, temper, ölçü ve adet bilgisini iletin; stok durumunu ve fiyat teklifini hızla paylaşalım.",
    cta: "İletişime Geç →",
    side: "right" as const,
  },
];

export default function HomeBlocks() {
  return (
    <>
      {BLOCKS.map(({ href, img, label, title, desc, cta, side }) => (
        <Link
          key={href}
          href={href}
          className={`hh-block hh-block--${side}`}
          aria-label={cta}
        >
          <div
            className="hh-block__bg"
            style={{ backgroundImage: `url(${img})` }}
          />
          <div className="hh-block__overlay" />
          <div className="hh-block__content">
            <span className="hh-block__label">{label}</span>
            <h2 className="hh-block__title">
              {title.split("\n").map((line, i) => (
                <span key={i} className="hh-block__title-line">
                  {line}
                </span>
              ))}
            </h2>
            <p className="hh-block__desc">{desc}</p>
            <span className="hh-block__cta">{cta}</span>
          </div>
        </Link>
      ))}

      <style>{`
        .hh-block {
          position: relative;
          display: block;
          min-height: 100vh;
          text-decoration: none;
          color: inherit;
          overflow: hidden;
        }
        .hh-block__bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transition: transform 0.9s var(--ease);
        }
        .hh-block:hover .hh-block__bg { transform: scale(1.05); }
        .hh-block__overlay {
          position: absolute;
          inset: 0;
          transition: background 0.5s;
        }
        .hh-block--left .hh-block__overlay {
          background: linear-gradient(105deg, rgba(7,16,29,0.88) 0%, rgba(7,16,29,0.40) 100%);
        }
        .hh-block--right .hh-block__overlay {
          background: linear-gradient(255deg, rgba(7,16,29,0.88) 0%, rgba(7,16,29,0.40) 100%);
        }
        .hh-block:hover .hh-block__overlay { filter: brightness(0.9); }
        .hh-block__content {
          position: relative;
          z-index: 2;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 6rem 3rem 4rem;
          max-width: 680px;
        }
        .hh-block--right .hh-block__content { margin-left: auto; }
        .hh-block__label {
          display: inline-block;
          width: fit-content;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--color-accent);
          padding: 0.3rem 0.9rem;
          border: 1px solid var(--color-accent-dim);
          border-radius: 999px;
          background: var(--color-accent-dim);
          margin-bottom: 0.75rem;
        }
        .hh-block__title {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 6vw, 5rem);
          font-weight: 700;
          line-height: 1.1;
          margin: 0.75rem 0 1rem;
          color: var(--color-text);
          letter-spacing: -0.02em;
          display: flex;
          flex-direction: column;
        }
        .hh-block__title-line { display: block; }
        .hh-block__desc {
          font-size: clamp(0.95rem, 2vw, 1.15rem);
          color: var(--color-text-muted);
          line-height: 1.75;
          margin: 0 0 1.5rem;
          max-width: 420px;
        }
        .hh-block__cta {
          display: inline-flex;
          color: var(--color-accent);
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: 0.03em;
          transition: transform 0.3s var(--ease);
        }
        .hh-block:hover .hh-block__cta { transform: translateX(10px); }
        @media (max-width: 768px) {
          .hh-block--right .hh-block__content { margin-left: 0; }
          .hh-block__content { padding: 6rem 1.5rem 3rem; }
        }
      `}</style>
    </>
  );
}
