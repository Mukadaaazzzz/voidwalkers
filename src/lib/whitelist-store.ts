import { getSupabaseAdmin } from "@/lib/supabase-server";

export type WhitelistEntry = {
  wallet: string;
  createdAt: string;
  followed: boolean;
  liked: boolean;
  commented: boolean;
  reposted: boolean;
  engagedAt: string | null;
};

export type Engagement = {
  followed: boolean;
  liked: boolean;
  commented: boolean;
  reposted: boolean;
};

export async function readWhitelist(): Promise<WhitelistEntry[]> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("whitelist")
    .select(
      "wallet, created_at, followed, liked, commented, reposted, engaged_at"
    )
    .order("created_at", { ascending: true });

  if (error) {
    console.error("[whitelist] read error:", error);
    throw new Error(error.message);
  }

  return (data ?? []).map((row) => ({
    wallet: row.wallet as string,
    createdAt: row.created_at as string,
    followed: Boolean(row.followed),
    liked: Boolean(row.liked),
    commented: Boolean(row.commented),
    reposted: Boolean(row.reposted),
    engagedAt: (row.engaged_at as string | null) ?? null,
  }));
}

export async function addWallet(
  wallet: string,
  engagement: Engagement
): Promise<{ ok: true; duplicate?: boolean } | { ok: false; error: string }> {
  const normalized = wallet.trim();

  if (!isValidWallet(normalized)) {
    return {
      ok: false,
      error:
        "Invalid wallet address. Use a full address (e.g. 0x… with 42 characters).",
    };
  }

  if (
    !engagement.followed ||
    !engagement.liked ||
    !engagement.commented ||
    !engagement.reposted
  ) {
    return {
      ok: false,
      error:
        "Complete all steps: follow, like, comment, and repost.",
    };
  }

  const supabase = getSupabaseAdmin();
  const engagedAt = new Date().toISOString();
  const flags = {
    followed: true,
    liked: true,
    commented: true,
    reposted: true,
    engaged_at: engagedAt,
  };

  const { data: existing, error: lookupError } = await supabase
    .from("whitelist")
    .select("id")
    .ilike("wallet", normalized)
    .maybeSingle();

  if (lookupError) {
    console.error("[whitelist] lookup error:", lookupError);
    return { ok: false, error: "Could not save wallet. Try again." };
  }

  if (existing?.id) {
    const { error: updateError } = await supabase
      .from("whitelist")
      .update(flags)
      .eq("id", existing.id);

    if (updateError) {
      console.error("[whitelist] update error:", updateError);
      return mapDbError(updateError.message, updateError.code);
    }

    return { ok: true, duplicate: true };
  }

  const { error: insertError } = await supabase.from("whitelist").insert({
    wallet: normalized,
    ...flags,
  });

  if (insertError) {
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

    return mapDbError(insertError.message, insertError.code);
  }

  return { ok: true };
}

function mapDbError(
  message: string,
  code?: string
): { ok: false; error: string } {
  if (/relation .* does not exist|Could not find the table/i.test(message)) {
    return {
      ok: false,
      error:
        "Whitelist table not found. Run supabase/whitelist.sql in the SQL Editor.",
    };
  }

  if (/column .* does not exist/i.test(message)) {
    return {
      ok: false,
      error:
        "Database needs an update. Re-run supabase/whitelist.sql to add engagement columns.",
    };
  }

  if (/permission denied|row-level security/i.test(message)) {
    return {
      ok: false,
      error:
        "Permission denied. Use the service_role key (not anon) in SUPABASE_SERVICE_ROLE_KEY.",
    };
  }

  return {
    ok: false,
    error: message || code || "Could not save wallet. Try again.",
  };
}

export function isValidWallet(wallet: string): boolean {
  const w = wallet.trim();
  if (w.length < 10 || w.length > 128) return false;

  if (/^0x[a-fA-F0-9]{40}$/.test(w)) return true;
  if (/^0x[a-fA-F0-9]{20,64}$/.test(w)) return true;
  if (/^[1-9A-HJ-NP-Za-km-z]{32,64}$/.test(w)) return true;
  if (/^[a-zA-Z0-9]{20,64}$/.test(w)) return true;

  return false;
}
