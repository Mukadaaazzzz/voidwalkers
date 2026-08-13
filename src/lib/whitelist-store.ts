import { getSupabaseAdmin } from "@/lib/supabase-server";

export type WhitelistEntry = {
  wallet: string;
  createdAt: string;
};

export async function readWhitelist(): Promise<WhitelistEntry[]> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("whitelist")
    .select("wallet, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("[whitelist] read error:", error);
    throw new Error(error.message);
  }

  return (data ?? []).map((row) => ({
    wallet: row.wallet as string,
    createdAt: row.created_at as string,
  }));
}

export async function addWallet(
  wallet: string
): Promise<{ ok: true; duplicate?: boolean } | { ok: false; error: string }> {
  const normalized = wallet.trim();

  if (!isValidWallet(normalized)) {
    return {
      ok: false,
      error:
        "Invalid wallet address. Use a full address (e.g. 0x… with 42 characters).",
    };
  }

  const supabase = getSupabaseAdmin();

  // Insert; ignore duplicate key (unique on wallet / lower(wallet))
  const { error: insertError } = await supabase.from("whitelist").insert({
    wallet: normalized,
  });

  if (insertError) {
    // Unique violation — already registered
    if (
      insertError.code === "23505" ||
      /duplicate|unique/i.test(insertError.message)
    ) {
      return { ok: true, duplicate: true };
    }

    console.error("[whitelist] insert error:", {
      code: insertError.code,
      message: insertError.message,
      details: insertError.details,
      hint: insertError.hint,
    });

    // Common setup mistakes
    if (
      /relation .* does not exist|Could not find the table/i.test(
        insertError.message
      )
    ) {
      return {
        ok: false,
        error:
          "Whitelist table not found. Run supabase/whitelist.sql in the SQL Editor.",
      };
    }

    if (/permission denied|row-level security/i.test(insertError.message)) {
      return {
        ok: false,
        error:
          "Permission denied. Use the service_role key (not anon) in SUPABASE_SERVICE_ROLE_KEY.",
      };
    }

    return {
      ok: false,
      error: insertError.message || "Could not save wallet. Try again.",
    };
  }

  return { ok: true };
}

/**
 * Accept common wallet shapes:
 * - EVM: 0x + 40 hex (42 chars total)
 * - Other chains: base58 / alnum, typically 20–64 chars
 * - Slightly looser so RH / mixed formats still work
 */
export function isValidWallet(wallet: string): boolean {
  const w = wallet.trim();
  if (w.length < 10 || w.length > 128) return false;

  // Standard EVM
  if (/^0x[a-fA-F0-9]{40}$/.test(w)) return true;

  // 0x with mixed length (some chains pad differently)
  if (/^0x[a-fA-F0-9]{20,64}$/.test(w)) return true;

  // Base58 / alphanumeric (Solana-style etc.) — no spaces
  if (/^[1-9A-HJ-NP-Za-km-z]{32,64}$/.test(w)) return true;

  // Generic chain address without separators
  if (/^[a-zA-Z0-9]{20,64}$/.test(w)) return true;

  return false;
}
