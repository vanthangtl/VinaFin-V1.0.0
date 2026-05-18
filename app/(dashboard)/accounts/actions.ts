"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type BankPartnerType = "vcb" | "momo" | "tcb" | "mb" | "vpb" | "zalopay" | "tpb" | "bidv";

export interface AccountCreateInput {
  type: BankPartnerType;
  title: string;
  account_number: string;
  balance: number;
}

export interface AccountUpdateInput {
  type?: BankPartnerType;
  title?: string;
  account_number?: string;
  balance?: number;
  status?: "connected" | "warning";
}

// ---------------------------------------------------------------------------
// Lấy danh sách tài khoản
// ---------------------------------------------------------------------------
export async function getAccounts() {
  const supabase = await createClient();

  // RLS sẽ tự động chỉ trả về các tài khoản của user hiện tại
  const { data, error } = await supabase
    .from("accounts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Lỗi khi lấy danh sách tài khoản:", error.message);
    return { accounts: [], error: error.message };
  }

  return { accounts: data || [], error: null };
}

// ---------------------------------------------------------------------------
// Thêm tài khoản mới
// ---------------------------------------------------------------------------
export async function createAccount(input: AccountCreateInput) {
  const supabase = await createClient();

  // Lấy user_id hiện tại
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) {
    return { error: "Không tìm thấy thông tin người dùng" };
  }

  const { error } = await supabase
    .from("accounts")
    .insert({
      user_id: user.id,
      type: input.type,
      title: input.title,
      account_number: input.account_number,
      balance: input.balance,
      status: "connected",
    });

  if (error) {
    console.error("Lỗi khi thêm tài khoản:", error.message);
    return { error: error.message };
  }

  revalidatePath("/accounts");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Cập nhật tài khoản
// ---------------------------------------------------------------------------
export async function updateAccount(id: string, input: AccountUpdateInput) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("accounts")
    .update(input)
    .eq("id", id);

  if (error) {
    console.error("Lỗi khi cập nhật tài khoản:", error.message);
    return { error: error.message };
  }

  revalidatePath("/accounts");
  return { success: true };
}

// ---------------------------------------------------------------------------
// Xóa tài khoản
// ---------------------------------------------------------------------------
export async function deleteAccount(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("accounts")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Lỗi khi xóa tài khoản:", error.message);
    return { error: error.message };
  }

  revalidatePath("/accounts");
  return { success: true };
}
