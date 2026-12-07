"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail, ArrowLeft } from "lucide-react";
import { signIn, type SignInState } from "@/lib/actions/auth";

export default function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, {});
  const [show, setShow] = useState(false);

  return (
    <div className="lg">
      <div className="lg__card">
        <div className="lg__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/mark-light.png" alt="" className="lg__mark" />
          <span className="lg__name">MAREŞAL</span>
          <span className="lg__sub">Yönetim Paneli</span>
        </div>

        <form action={action} className="lg__form">
          <input type="hidden" name="next" value={next} />
          <label className="lg__field">
            <span>E-posta</span>
            <div className="lg__input">
              <Mail size={16} />
              <input name="email" type="email" autoComplete="username" required placeholder="info@maresalendustri.com" />
            </div>
          </label>
          <label className="lg__field">
            <span>Şifre</span>
            <div className="lg__input">
              <Lock size={16} />
              <input name="password" type={show ? "text" : "password"} autoComplete="current-password" required placeholder="••••••••" />
              <button type="button" className="lg__eye" onClick={() => setShow((s) => !s)} aria-label={show ? "Şifreyi gizle" : "Şifreyi göster"}>
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          {state.error && <p className="lg__error" role="alert">{state.error}</p>}

          <button type="submit" className="lg__submit" disabled={pending}>
            {pending ? "Giriş yapılıyor…" : "Giriş Yap"}
          </button>
        </form>

        <Link href="/" className="lg__back">
          <ArrowLeft size={14} /> Siteye dön
        </Link>
      </div>

      <style>{`
        .lg { min-height: 100vh; display: grid; place-items: center; padding: 1.5rem;
          background: radial-gradient(ellipse at top, #12305a 0%, #07101d 60%); }
        .lg__card { width: 100%; max-width: 400px; background: rgba(17,32,58,.75); border: 1px solid rgba(110,168,230,.18);
          border-radius: 20px; padding: 2.5rem 2rem 1.75rem; box-shadow: 0 24px 64px rgba(0,0,0,.5); backdrop-filter: blur(12px); }
        .lg__brand { display: flex; flex-direction: column; align-items: center; gap: .4rem; margin-bottom: 2rem; }
        .lg__mark { height: 54px; width: auto; }
        .lg__name { font-family: var(--font-display); font-weight: 700; font-size: 1.35rem; letter-spacing: .14em; color: #fff; margin-top: .5rem; }
        .lg__sub { font-size: .7rem; letter-spacing: .3em; text-transform: uppercase; color: #9fb6cf; }
        .lg__form { display: flex; flex-direction: column; gap: 1rem; }
        .lg__field { display: flex; flex-direction: column; gap: .4rem; font-size: .78rem; font-weight: 600; color: var(--color-text-muted); }
        .lg__input { display: flex; align-items: center; gap: .6rem; padding: 0 .9rem; border-radius: 10px;
          background: rgba(7,16,29,.7); border: 1px solid rgba(255,255,255,.08); color: var(--color-text-dim); transition: border-color .2s; }
        .lg__input:focus-within { border-color: var(--color-accent); color: var(--color-accent); }
        .lg__input input { flex: 1; background: none; border: 0; outline: 0; padding: .8rem 0; color: var(--color-text); font: inherit; font-size: .92rem; font-weight: 400; }
        .lg__eye { background: none; border: 0; color: var(--color-text-dim); cursor: pointer; display: flex; }
        .lg__error { font-size: .82rem; color: #fca5a5; background: rgba(239,68,68,.1); border: 1px solid rgba(239,68,68,.25); padding: .6rem .8rem; border-radius: 8px; }
        .lg__submit { margin-top: .5rem; padding: .85rem; border-radius: 10px; border: 0; cursor: pointer; font-weight: 700; font-size: .92rem;
          color: #07101d; background: linear-gradient(135deg, #8fbcea, #dbe7f4); transition: transform .15s, opacity .15s; }
        .lg__submit:hover { transform: translateY(-1px); }
        .lg__submit:disabled { opacity: .6; cursor: wait; transform: none; }
        .lg__back { display: inline-flex; align-items: center; gap: .35rem; margin-top: 1.5rem; font-size: .78rem; color: var(--color-text-dim); }
        .lg__back:hover { color: var(--color-text-muted); }
      `}</style>
    </div>
  );
}
