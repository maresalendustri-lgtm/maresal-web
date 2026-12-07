import Image from "next/image";

type LogoProps = {
  /** Height of the shield mark in px */
  size?: number;
  /** Show the "ENDÜSTRİ" line under the name */
  tagline?: boolean;
  className?: string;
};

/**
 * Mareşal brand lockup: winged shield mark + MAREŞAL wordmark + ENDÜSTRİ.
 * Matches the business card front.
 */
export default function Logo({ size = 40, tagline = true, className = "" }: LogoProps) {
  return (
    <span className={`brand ${className}`} style={{ ["--brand-h" as string]: `${size}px` }}>
      <Image
        src="/brand/mark-light.png"
        alt=""
        width={Math.round(size * 2.2)}
        height={size}
        className="brand__mark"
        priority
      />
      <span className="brand__text">
        <span className="brand__name">MAREŞAL</span>
        {tagline && <span className="brand__tag">ENDÜSTRİ</span>}
      </span>
      <style>{`
        .brand { display: inline-flex; align-items: center; gap: calc(var(--brand-h) * 0.28); line-height: 1; }
        .brand__mark { height: var(--brand-h); width: auto; flex-shrink: 0; filter: drop-shadow(0 2px 6px rgba(0,0,0,.35)); }
        .brand__text { display: flex; flex-direction: column; gap: calc(var(--brand-h) * 0.12); }
        .brand__name {
          font-family: var(--font-brand), var(--font-body);
          font-weight: 700;
          font-size: calc(var(--brand-h) * 0.56);
          letter-spacing: 0.08em;
          color: #fff;
        }
        .brand__tag {
          display: flex; align-items: center; gap: 0.45em;
          font-family: var(--font-brand), var(--font-body);
          font-weight: 500;
          font-size: calc(var(--brand-h) * 0.2);
          letter-spacing: 0.42em;
          color: #9fb6cf;
        }
        .brand__tag::after { content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(159,182,207,.6), transparent); }
      `}</style>
    </span>
  );
}
