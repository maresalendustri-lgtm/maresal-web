"use server";

import { revalidatePath } from "next/cache";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth";

export type Message = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  read: boolean;
  archived: boolean;
  replied_at: string | null;
  reply_body: string | null;
  created_at: string;
};

function db() {
  const supabase = createAdminSupabase();
  if (!supabase) throw new Error("Supabase is not configured");
  return supabase;
}

function refresh() {
  revalidatePath("/admin/mesajlar");
  revalidatePath("/admin", "layout");
}

export async function getMessages(): Promise<Message[]> {
  await requireAdmin();
  const supabase = createAdminSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map((m) => ({
    archived: false,
    replied_at: null,
    reply_body: null,
    ...m,
  })) as Message[];
}

/** Unread, non-archived count for the sidebar badge. Never throws. */
export async function getUnreadCount(): Promise<number> {
  try {
    await requireAdmin();
    const supabase = createAdminSupabase();
    if (!supabase) return 0;
    const { count } = await supabase
      .from("messages")
      .select("id", { count: "exact", head: true })
      .eq("read", false)
      .neq("archived", true);
    return count ?? 0;
  } catch {
    return 0;
  }
}

export async function setMessagesRead(ids: string[], read: boolean): Promise<void> {
  await requireAdmin();
  if (!ids.length) return;
  const { error } = await db().from("messages").update({ read }).in("id", ids);
  if (error) throw new Error(error.message);
  refresh();
}

/** Kept for older callers. */
export async function markMessageRead(id: string): Promise<void> {
  await setMessagesRead([id], true);
}

export async function setMessagesArchived(ids: string[], archived: boolean): Promise<void> {
  await requireAdmin();
  if (!ids.length) return;
  const { error } = await db().from("messages").update({ archived, read: true }).in("id", ids);
  if (error) throw new Error(error.message);
  refresh();
}

export async function markMessageReplied(id: string, replyBody: string): Promise<string> {
  await requireAdmin();
  const replied_at = new Date().toISOString();
  const { error } = await db()
    .from("messages")
    .update({ replied_at, reply_body: replyBody.slice(0, 10000), read: true })
    .eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
  return replied_at;
}

export async function deleteMessages(ids: string[]): Promise<void> {
  await requireAdmin();
  if (!ids.length) return;
  const { error } = await db().from("messages").delete().in("id", ids);
  if (error) throw new Error(error.message);
  refresh();
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Public: contact form submission. */
export async function createMessage(params: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  /** Honeypot — real visitors leave it empty */
  website?: string;
}): Promise<void> {
  if (params.website) return; // bot: pretend success
  const name = params.name?.trim().slice(0, 120);
  const email = params.email?.trim().toLowerCase().slice(0, 200);
  const message = params.message?.trim().slice(0, 5000);
  if (!name || !email || !message || !EMAIL_RE.test(email)) {
    throw new Error("Lütfen ad, geçerli bir e-posta ve mesaj girin.");
  }

  const supabase = createAdminSupabase();
  if (!supabase) throw new Error("Supabase is not configured");
  const { error } = await supabase.from("messages").insert({
    name,
    email,
    phone: params.phone?.trim().slice(0, 40) || null,
    subject: params.subject?.trim().slice(0, 200) || null,
    message,
  });

  if (error) throw new Error(error.message);
  revalidatePath("/admin/mesajlar");
}
