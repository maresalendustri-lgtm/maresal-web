"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import {
  Search, Mail, MailOpen, Archive, ArchiveRestore, Trash2, Reply, Phone, Copy, Check,
  ArrowLeft, Send, ExternalLink, Inbox, CheckCheck, X, Clock, CornerUpLeft,
} from "lucide-react";
import {
  setMessagesRead, setMessagesArchived, deleteMessages, markMessageReplied,
} from "@/lib/actions/messages";
import type { Message } from "@/lib/actions/messages";
import { BUSINESS } from "@/lib/business";

type Folder = "inbox" | "unread" | "replied" | "archived";

const FOLDERS: { key: Folder; label: string; icon: typeof Inbox }[] = [
  { key: "inbox", label: "Gelen Kutusu", icon: Inbox },
  { key: "unread", label: "Okunmamış", icon: Mail },
  { key: "replied", label: "Yanıtlandı", icon: CheckCheck },
  { key: "archived", label: "Arşiv", icon: Archive },
];

const SIGNATURE = `\n\nSaygılarımızla,\n\nMareşal Endüstri\n${BUSINESS.phoneDisplay}\n${BUSINESS.email}\n${BUSINESS.url.replace("https://", "www.")}`;

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toLocaleUpperCase("tr")).join("") || "?";
}

function fmtShort(d: string) {
  const date = new Date(d);
  const now = new Date();
  if (date.toDateString() === now.toDateString()) {
    return date.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  }
  return date.toLocaleDateString("tr-TR", { day: "numeric", month: "short" });
}

function fmtLong(d: string) {
  return new Date(d).toLocaleString("tr-TR", {
    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

function buildReply(msg: Message) {
  const quoted = msg.message.length > 600 ? msg.message.slice(0, 600) + "…" : msg.message;
  return (
    `Sayın ${msg.name},\n\nMesajınız için teşekkür ederiz.\n\n` +
    SIGNATURE.trimStart() +
    `\n\n----- ${fmtLong(msg.created_at)} tarihinde ${msg.name} yazdı -----\n` +
    quoted.split("\n").map((l) => "> " + l).join("\n")
  );
}

export default function AdminMessagesClient({ initialMessages }: { initialMessages: Message[] }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [folder, setFolder] = useState<Folder>("inbox");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replySubject, setReplySubject] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<string[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const counts = useMemo(() => ({
    inbox: messages.filter((m) => !m.archived).length,
    unread: messages.filter((m) => !m.read && !m.archived).length,
    replied: messages.filter((m) => m.replied_at && !m.archived).length,
    archived: messages.filter((m) => m.archived).length,
  }), [messages]);

  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    return messages.filter((m) => {
      if (folder === "archived" ? !m.archived : m.archived) return false;
      if (folder === "unread" && m.read) return false;
      if (folder === "replied" && !m.replied_at) return false;
      if (!q) return true;
      return [m.name, m.email, m.phone ?? "", m.subject ?? "", m.message]
        .some((v) => v.toLocaleLowerCase("tr").includes(q));
    });
  }, [messages, folder, query]);

  const selected = messages.find((m) => m.id === selectedId) ?? null;

  /** Optimistic update + server call, rolled back on error. */
  const run = (patch: (m: Message) => Message | null, ids: string[], call: () => Promise<unknown>, ok?: string) => {
    const before = messages;
    setMessages((prev) => prev.flatMap((m) => {
      if (!ids.includes(m.id)) return [m];
      const next = patch(m);
      return next ? [next] : [];
    }));
    startTransition(async () => {
      try {
        await call();
        if (ok) setToast(ok);
      } catch (e) {
        setMessages(before);
        setToast(e instanceof Error ? e.message : "İşlem başarısız oldu.");
      }
    });
  };

  const open = (m: Message) => {
    setSelectedId(m.id);
    setReplyOpen(false);
    if (!m.read) run((x) => ({ ...x, read: true }), [m.id], () => setMessagesRead([m.id], true));
  };

  const setRead = (ids: string[], read: boolean) =>
    run((m) => ({ ...m, read }), ids, () => setMessagesRead(ids, read), read ? "Okundu olarak işaretlendi" : "Okunmadı olarak işaretlendi");

  const setArchived = (ids: string[], archived: boolean) => {
    run((m) => ({ ...m, archived, read: true }), ids, () => setMessagesArchived(ids, archived), archived ? "Arşivlendi" : "Gelen kutusuna taşındı");
    if (selectedId && ids.includes(selectedId)) setSelectedId(null);
    setChecked(new Set());
  };

  const doDelete = (ids: string[]) => {
    run(() => null, ids, () => deleteMessages(ids), ids.length > 1 ? `${ids.length} mesaj silindi` : "Mesaj silindi");
    if (selectedId && ids.includes(selectedId)) setSelectedId(null);
    setChecked(new Set());
    setConfirmDelete(null);
  };

  const startReply = (m: Message) => {
    setReplySubject(`Re: ${m.subject || "Web sitesi iletişim formu"}`);
    setReplyText(buildReply(m));
    setReplyOpen(true);
  };

  const sendReply = (via: "gmail" | "mailto") => {
    if (!selected) return;
    const to = encodeURIComponent(selected.email);
    const su = encodeURIComponent(replySubject);
    const body = encodeURIComponent(replyText);
    const url = via === "gmail"
      ? `https://mail.google.com/mail/?authuser=${encodeURIComponent(BUSINESS.email)}&view=cm&fs=1&to=${to}&su=${su}&body=${body}`
      : `mailto:${selected.email}?subject=${su}&body=${body}`;
    window.open(url, via === "gmail" ? "_blank" : "_self", "noopener");
    const id = selected.id;
    const text = replyText;
    run((m) => ({ ...m, read: true, replied_at: new Date().toISOString(), reply_body: text }), [id],
      () => markMessageReplied(id, text), "Yanıtlandı olarak işaretlendi");
    setReplyOpen(false);
  };

  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 1500);
    } catch { /* clipboard blocked */ }
  };

  const toggleCheck = (id: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

  const allChecked = visible.length > 0 && visible.every((m) => checked.has(m.id));
  const checkedIds = [...checked].filter((id) => visible.some((m) => m.id === id));

  return (
    <div className={`ib ${selected ? "ib--detail" : ""}`}>
      {/* Folders */}
      <aside className="ib__folders">
        {FOLDERS.map(({ key, label, icon: Icon }) => (
          <button key={key} type="button" className={`ib__folder ${folder === key ? "ib__folder--on" : ""}`}
            onClick={() => { setFolder(key); setChecked(new Set()); setSelectedId(null); }}>
            <Icon size={16} />
            <span>{label}</span>
            {counts[key] > 0 && <span className={`ib__count ${key === "unread" ? "ib__count--hot" : ""}`}>{counts[key]}</span>}
          </button>
        ))}
        <p className="ib__hint">
          Yanıtlar <strong>{BUSINESS.email}</strong> adresinden Gmail ile gönderilir.
        </p>
      </aside>

      {/* List */}
      <section className="ib__list">
        <div className="ib__toolbar">
          <label className="ib__check" title="Tümünü seç">
            <input type="checkbox" checked={allChecked}
              onChange={() => setChecked(allChecked ? new Set() : new Set(visible.map((m) => m.id)))} />
          </label>
          {checkedIds.length > 0 ? (
            <div className="ib__bulk">
              <span>{checkedIds.length} seçili</span>
              <button type="button" title="Okundu" onClick={() => { setRead(checkedIds, true); setChecked(new Set()); }}><MailOpen size={16} /></button>
              <button type="button" title="Okunmadı" onClick={() => { setRead(checkedIds, false); setChecked(new Set()); }}><Mail size={16} /></button>
              {folder === "archived"
                ? <button type="button" title="Gelen kutusuna taşı" onClick={() => setArchived(checkedIds, false)}><ArchiveRestore size={16} /></button>
                : <button type="button" title="Arşivle" onClick={() => setArchived(checkedIds, true)}><Archive size={16} /></button>}
              <button type="button" title="Sil" className="ib__danger" onClick={() => setConfirmDelete(checkedIds)}><Trash2 size={16} /></button>
            </div>
          ) : (
            <div className="ib__search">
              <Search size={15} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="İsim, e-posta veya mesaj ara…" />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Temizle"><X size={14} /></button>}
            </div>
          )}
        </div>

        <div className="ib__items">
          {visible.length === 0 && (
            <div className="ib__empty">
              <Inbox size={34} />
              <p>{query ? "Aramanızla eşleşen mesaj yok." : "Bu klasörde mesaj yok."}</p>
            </div>
          )}
          {visible.map((m) => (
            <div key={m.id}
              className={`ib__item ${selectedId === m.id ? "ib__item--on" : ""} ${!m.read ? "ib__item--unread" : ""}`}
              onClick={() => open(m)} role="button" tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter") open(m); }}>
              <label className="ib__check" onClick={(e) => e.stopPropagation()}>
                <input type="checkbox" checked={checked.has(m.id)} onChange={() => toggleCheck(m.id)} />
              </label>
              <span className="ib__avatar">{initials(m.name)}</span>
              <div className="ib__item-body">
                <div className="ib__item-top">
                  <span className="ib__item-name">{m.name}</span>
                  <span className="ib__item-date">{fmtShort(m.created_at)}</span>
                </div>
                <div className="ib__item-subject">
                  {m.replied_at && <CornerUpLeft size={12} className="ib__replied-ic" />}
                  {m.subject || m.email}
                </div>
                <div className="ib__item-preview">{m.message}</div>
              </div>
              {!m.read && <span className="ib__dot" aria-label="Okunmamış" />}
            </div>
          ))}
        </div>
      </section>

      {/* Detail */}
      <section className="ib__detail">
        {!selected ? (
          <div className="ib__placeholder">
            <MailOpen size={44} />
            <p>Okumak için bir mesaj seçin</p>
            <span>{counts.unread > 0 ? `${counts.unread} okunmamış mesajınız var` : "Tüm mesajlar okundu"}</span>
          </div>
        ) : (
          <>
            <div className="ib__dtools">
              <button type="button" className="ib__back" onClick={() => setSelectedId(null)}><ArrowLeft size={16} /> Geri</button>
              <div className="ib__dtools-right">
                <button type="button" title="Okunmadı olarak işaretle" onClick={() => { setRead([selected.id], false); setSelectedId(null); }}><Mail size={16} /></button>
                {selected.archived
                  ? <button type="button" title="Gelen kutusuna taşı" onClick={() => setArchived([selected.id], false)}><ArchiveRestore size={16} /></button>
                  : <button type="button" title="Arşivle" onClick={() => setArchived([selected.id], true)}><Archive size={16} /></button>}
                <button type="button" title="Sil" className="ib__danger" onClick={() => setConfirmDelete([selected.id])}><Trash2 size={16} /></button>
              </div>
            </div>

            <div className="ib__dscroll">
              <h2 className="ib__subject">{selected.subject || "Web sitesi iletişim formu"}</h2>
              <div className="ib__badges">
                {selected.replied_at
                  ? <span className="ib__badge ib__badge--ok"><CheckCheck size={12} /> Yanıtlandı · {fmtShort(selected.replied_at)}</span>
                  : <span className="ib__badge"><Clock size={12} /> Yanıt bekliyor</span>}
                {selected.archived && <span className="ib__badge"><Archive size={12} /> Arşivde</span>}
              </div>

              <div className="ib__sender">
                <span className="ib__avatar ib__avatar--lg">{initials(selected.name)}</span>
                <div className="ib__sender-info">
                  <strong>{selected.name}</strong>
                  <div className="ib__contact">
                    <a href={`mailto:${selected.email}`}>{selected.email}</a>
                    <button type="button" onClick={() => copy(selected.email, "email")} title="Kopyala">
                      {copied === "email" ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>
                  {selected.phone && (
                    <div className="ib__contact">
                      <Phone size={12} />
                      <a href={`tel:${selected.phone.replace(/[^\d+]/g, "")}`}>{selected.phone}</a>
                      <button type="button" onClick={() => copy(selected.phone!, "phone")} title="Kopyala">
                        {copied === "phone" ? <Check size={13} /> : <Copy size={13} />}
                      </button>
                    </div>
                  )}
                </div>
                <time className="ib__time">{fmtLong(selected.created_at)}</time>
              </div>

              <div className="ib__message">{selected.message}</div>

              {selected.reply_body && !replyOpen && (
                <details className="ib__prev-reply">
                  <summary><CornerUpLeft size={13} /> Gönderilen yanıt ({fmtLong(selected.replied_at!)})</summary>
                  <pre>{selected.reply_body}</pre>
                </details>
              )}

              {replyOpen ? (
                <div className="ib__reply">
                  <div className="ib__reply-row"><span>Kime</span><strong>{selected.name} &lt;{selected.email}&gt;</strong></div>
                  <div className="ib__reply-row">
                    <span>Konu</span>
                    <input value={replySubject} onChange={(e) => setReplySubject(e.target.value)} />
                  </div>
                  <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} rows={12} autoFocus />
                  <div className="ib__reply-actions">
                    <button type="button" className="ib__primary" onClick={() => sendReply("gmail")}>
                      <Send size={15} /> Gmail ile Gönder <ExternalLink size={13} />
                    </button>
                    <button type="button" onClick={() => sendReply("mailto")}><Mail size={15} /> E-posta uygulaması</button>
                    <button type="button" onClick={() => copy(replyText, "reply")}>
                      {copied === "reply" ? <Check size={15} /> : <Copy size={15} />} Kopyala
                    </button>
                    <button type="button" className="ib__ghost" onClick={() => setReplyOpen(false)}>İptal</button>
                  </div>
                  <p className="ib__reply-note">
                    Gmail yeni sekmede hazır taslakla açılır; orada &quot;Gönder&quot;e basın. Mesaj otomatik olarak &quot;Yanıtlandı&quot; işaretlenir.
                  </p>
                </div>
              ) : (
                <div className="ib__actions">
                  <button type="button" className="ib__primary" onClick={() => startReply(selected)}><Reply size={16} /> Yanıtla</button>
                  {selected.phone && (
                    <a className="ib__btn" href={`tel:${selected.phone.replace(/[^\d+]/g, "")}`}><Phone size={15} /> Ara</a>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </section>

      {/* Delete confirm */}
      {confirmDelete && (
        <div className="ib__modal" onClick={() => setConfirmDelete(null)}>
          <div className="ib__modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <Trash2 size={26} className="ib__modal-ic" />
            <h3>{confirmDelete.length > 1 ? `${confirmDelete.length} mesaj silinsin mi?` : "Mesaj silinsin mi?"}</h3>
            <p>Bu işlem geri alınamaz. Saklamak istiyorsanız arşivleyebilirsiniz.</p>
            <div className="ib__modal-actions">
              <button type="button" className="ib__ghost" onClick={() => setConfirmDelete(null)}>Vazgeç</button>
              {folder !== "archived" && (
                <button type="button" onClick={() => { setArchived(confirmDelete, true); setConfirmDelete(null); }}><Archive size={15} /> Arşivle</button>
              )}
              <button type="button" className="ib__delete" onClick={() => doDelete(confirmDelete)}><Trash2 size={15} /> Kalıcı Olarak Sil</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="ib__toast">{toast}</div>}
      {pending && <div className="ib__saving" aria-hidden="true" />}

      <style>{`
        .ib { display: grid; grid-template-columns: 210px minmax(280px, 380px) 1fr; height: calc(100vh - 140px); min-height: 520px;
          background: var(--color-bg-elevated); border: 1px solid var(--color-border); border-radius: 16px; overflow: hidden; position: relative; }
        .ib button { font: inherit; cursor: pointer; }
        .ib__folders { border-right: 1px solid var(--color-border); padding: 1rem .6rem; display: flex; flex-direction: column; gap: .2rem; background: rgba(7,16,29,.4); }
        .ib__folder { display: flex; align-items: center; gap: .65rem; padding: .62rem .75rem; border-radius: 9px; border: 0; background: none;
          color: var(--color-text-muted); font-size: .86rem; text-align: left; transition: background .15s, color .15s; }
        .ib__folder:hover { background: rgba(255,255,255,.04); color: var(--color-text); }
        .ib__folder--on { background: rgba(110,168,230,.14); color: #cfe2f7; font-weight: 600; }
        .ib__folder span:nth-child(2) { flex: 1; }
        .ib__count { font-size: .7rem; padding: .1rem .45rem; border-radius: 999px; background: rgba(255,255,255,.07); color: var(--color-text-muted); }
        .ib__count--hot { background: var(--color-accent); color: #07101d; font-weight: 700; }
        .ib__hint { margin-top: auto; font-size: .72rem; line-height: 1.5; color: var(--color-text-dim); padding: .75rem; }
        .ib__hint strong { color: var(--color-text-muted); font-weight: 500; word-break: break-all; }

        .ib__list { border-right: 1px solid var(--color-border); display: flex; flex-direction: column; min-width: 0; }
        .ib__toolbar { display: flex; align-items: center; gap: .6rem; padding: .7rem .8rem; border-bottom: 1px solid var(--color-border); min-height: 54px; }
        .ib__check { display: flex; align-items: center; padding: .2rem; }
        .ib__check input { width: 15px; height: 15px; accent-color: var(--color-accent); cursor: pointer; }
        .ib__search { flex: 1; display: flex; align-items: center; gap: .5rem; padding: .45rem .7rem; border-radius: 9px;
          background: rgba(7,16,29,.6); border: 1px solid var(--color-border); color: var(--color-text-dim); }
        .ib__search:focus-within { border-color: rgba(110,168,230,.45); }
        .ib__search input { flex: 1; min-width: 0; background: none; border: 0; outline: 0; color: var(--color-text); font-size: .84rem; }
        .ib__search button { background: none; border: 0; color: var(--color-text-dim); display: flex; }
        .ib__bulk { flex: 1; display: flex; align-items: center; gap: .3rem; font-size: .8rem; color: var(--color-text-muted); }
        .ib__bulk span { margin-right: auto; }
        .ib__bulk button, .ib__dtools-right button { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 8px;
          border: 1px solid var(--color-border); background: rgba(255,255,255,.02); color: var(--color-text-muted); transition: all .15s; }
        .ib__bulk button:hover, .ib__dtools-right button:hover { color: var(--color-text); border-color: rgba(110,168,230,.4); background: rgba(110,168,230,.08); }
        .ib .ib__danger:hover { color: #fca5a5; border-color: rgba(239,68,68,.45); background: rgba(239,68,68,.1); }
        .ib__items { flex: 1; overflow-y: auto; }
        .ib__item { position: relative; display: flex; gap: .65rem; align-items: flex-start; padding: .85rem .8rem; cursor: pointer;
          border-bottom: 1px solid rgba(255,255,255,.04); border-left: 3px solid transparent; transition: background .15s; }
        .ib__item:hover { background: rgba(255,255,255,.025); }
        .ib__item--on { background: rgba(110,168,230,.1) !important; border-left-color: var(--color-accent); }
        .ib__avatar { flex-shrink: 0; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #1f4e8c, #0b2545); color: #dbe7f4; font-size: .78rem; font-weight: 700; letter-spacing: .02em; }
        .ib__avatar--lg { width: 46px; height: 46px; font-size: .95rem; }
        .ib__item-body { flex: 1; min-width: 0; }
        .ib__item-top { display: flex; justify-content: space-between; gap: .5rem; }
        .ib__item-name { font-size: .87rem; color: var(--color-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .ib__item-date { font-size: .72rem; color: var(--color-text-dim); flex-shrink: 0; }
        .ib__item-subject { display: flex; align-items: center; gap: .3rem; font-size: .82rem; color: var(--color-text-muted); margin-top: .15rem;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .ib__replied-ic { color: #4ade80; flex-shrink: 0; }
        .ib__item-preview { font-size: .78rem; color: var(--color-text-dim); margin-top: .2rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.45; }
        .ib__item--unread .ib__item-name, .ib__item--unread .ib__item-subject { color: var(--color-text); font-weight: 700; }
        .ib__item--unread .ib__item-date { color: var(--color-accent); font-weight: 600; }
        .ib__dot { position: absolute; right: .8rem; bottom: 1rem; width: 8px; height: 8px; border-radius: 50%; background: var(--color-accent); box-shadow: 0 0 8px rgba(110,168,230,.7); }
        .ib__empty, .ib__placeholder { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .6rem; height: 100%;
          color: var(--color-text-dim); text-align: center; padding: 2rem; font-size: .88rem; }
        .ib__placeholder p { color: var(--color-text-muted); font-size: 1rem; }
        .ib__placeholder span { font-size: .8rem; }

        .ib__detail { display: flex; flex-direction: column; min-width: 0; }
        .ib__dtools { display: flex; align-items: center; justify-content: space-between; padding: .7rem 1rem; border-bottom: 1px solid var(--color-border); min-height: 54px; }
        .ib__dtools-right { display: flex; gap: .35rem; margin-left: auto; }
        .ib__back { display: none; align-items: center; gap: .35rem; background: none; border: 0; color: var(--color-text-muted); font-size: .85rem; }
        .ib__dscroll { flex: 1; overflow-y: auto; padding: 1.6rem 1.8rem 2rem; }
        .ib__subject { font-family: var(--font-display); font-size: 1.35rem; font-weight: 700; color: var(--color-text); line-height: 1.3; margin: 0 0 .6rem; }
        .ib__badges { display: flex; flex-wrap: wrap; gap: .4rem; margin-bottom: 1.4rem; }
        .ib__badge { display: inline-flex; align-items: center; gap: .3rem; font-size: .7rem; font-weight: 600; padding: .25rem .6rem; border-radius: 999px;
          background: rgba(255,255,255,.05); color: var(--color-text-muted); border: 1px solid var(--color-border); }
        .ib__badge--ok { background: rgba(74,222,128,.1); color: #86efac; border-color: rgba(74,222,128,.25); }
        .ib__sender { display: flex; align-items: flex-start; gap: .85rem; padding-bottom: 1.2rem; border-bottom: 1px solid var(--color-border); }
        .ib__sender-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: .2rem; }
        .ib__sender-info strong { color: var(--color-text); font-size: .98rem; }
        .ib__contact { display: flex; align-items: center; gap: .4rem; font-size: .84rem; color: var(--color-text-dim); }
        .ib__contact a { color: var(--color-accent); word-break: break-all; }
        .ib__contact a:hover { text-decoration: underline; }
        .ib__contact button { background: none; border: 0; color: var(--color-text-dim); display: flex; padding: .15rem; }
        .ib__contact button:hover { color: var(--color-text); }
        .ib__time { font-size: .76rem; color: var(--color-text-dim); white-space: nowrap; }
        .ib__message { white-space: pre-wrap; word-break: break-word; font-size: .95rem; line-height: 1.75; color: var(--color-text); padding: 1.4rem 0; }
        .ib__actions { display: flex; gap: .6rem; flex-wrap: wrap; }
        .ib__primary, .ib__btn, .ib__reply-actions button, .ib__modal-actions button { display: inline-flex; align-items: center; gap: .45rem;
          padding: .62rem 1.05rem; border-radius: 9px; font-size: .85rem; font-weight: 600; border: 1px solid var(--color-border);
          background: rgba(255,255,255,.03); color: var(--color-text); transition: all .15s; }
        .ib__btn:hover, .ib__reply-actions button:hover, .ib__modal-actions button:hover { border-color: rgba(110,168,230,.45); }
        .ib .ib__primary { background: linear-gradient(135deg, #3b7bd0, #1f4e8c); border-color: transparent; color: #fff; }
        .ib .ib__primary:hover { filter: brightness(1.12); }
        .ib .ib__ghost { background: none; border-color: transparent; color: var(--color-text-muted); }
        .ib__prev-reply { margin-bottom: 1.2rem; border: 1px solid var(--color-border); border-radius: 10px; background: rgba(74,222,128,.04); }
        .ib__prev-reply summary { display: flex; align-items: center; gap: .4rem; cursor: pointer; padding: .7rem .9rem; font-size: .8rem; color: #86efac; }
        .ib__prev-reply pre { white-space: pre-wrap; font: inherit; font-size: .84rem; color: var(--color-text-muted); padding: 0 .9rem .9rem; line-height: 1.6; }
        .ib__reply { border: 1px solid rgba(110,168,230,.3); border-radius: 12px; background: rgba(7,16,29,.55); overflow: hidden; }
        .ib__reply-row { display: flex; align-items: center; gap: .8rem; padding: .6rem .9rem; border-bottom: 1px solid var(--color-border); font-size: .84rem; }
        .ib__reply-row span { width: 42px; color: var(--color-text-dim); flex-shrink: 0; }
        .ib__reply-row strong { color: var(--color-text); font-weight: 500; word-break: break-all; }
        .ib__reply-row input { flex: 1; background: none; border: 0; outline: 0; color: var(--color-text); font-size: .86rem; }
        .ib__reply textarea { display: block; width: 100%; background: none; border: 0; outline: 0; resize: vertical; padding: .9rem; color: var(--color-text);
          font-family: inherit; font-size: .9rem; line-height: 1.6; min-height: 220px; }
        .ib__reply-actions { display: flex; flex-wrap: wrap; gap: .5rem; padding: .8rem .9rem; border-top: 1px solid var(--color-border); }
        .ib__reply-note { font-size: .74rem; color: var(--color-text-dim); padding: 0 .9rem .9rem; line-height: 1.5; }

        .ib__modal { position: fixed; inset: 0; z-index: 400; background: rgba(0,0,0,.6); backdrop-filter: blur(4px); display: grid; place-items: center; padding: 1rem; }
        .ib__modal-card { width: 100%; max-width: 420px; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 16px; padding: 1.6rem; text-align: center; }
        .ib__modal-ic { color: #f87171; margin-bottom: .6rem; }
        .ib__modal-card h3 { color: var(--color-text); font-size: 1.1rem; margin-bottom: .4rem; }
        .ib__modal-card p { color: var(--color-text-muted); font-size: .86rem; line-height: 1.55; margin-bottom: 1.3rem; }
        .ib__modal-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; }
        .ib .ib__delete { background: #dc2626; border-color: #dc2626; color: #fff; }
        .ib .ib__delete:hover { background: #ef4444; }
        .ib__toast { position: fixed; bottom: 1.5rem; left: 50%; transform: translateX(-50%); z-index: 500; padding: .7rem 1.2rem; border-radius: 10px;
          background: #e6eef8; color: #0b2545; font-size: .85rem; font-weight: 600; box-shadow: 0 10px 30px rgba(0,0,0,.4); animation: fadeInUp .25s ease; }
        .ib__saving { position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--color-accent), transparent);
          background-size: 200% 100%; animation: ibLoad 1s linear infinite; }
        @keyframes ibLoad { from { background-position: 200% 0; } to { background-position: -200% 0; } }

        @media (max-width: 1100px) {
          .ib { grid-template-columns: minmax(260px, 340px) 1fr; }
          .ib__folders { grid-column: 1 / -1; flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--color-border); padding: .5rem; }
          .ib__folder { white-space: nowrap; }
          .ib__hint { display: none; }
          .ib { grid-template-rows: auto 1fr; }
        }
        @media (max-width: 760px) {
          .ib { grid-template-columns: 1fr; height: calc(100vh - 120px); }
          .ib__detail { display: none; }
          .ib--detail .ib__list, .ib--detail .ib__folders { display: none; }
          .ib--detail .ib__detail { display: flex; grid-row: 1 / -1; }
          .ib__back { display: inline-flex; }
          .ib__dscroll { padding: 1.2rem 1rem 2rem; }
          .ib__sender { flex-wrap: wrap; }
          .ib__time { width: 100%; }
        }
      `}</style>
    </div>
  );
}
