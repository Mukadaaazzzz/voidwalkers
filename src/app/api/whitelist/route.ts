import { NextResponse } from "next/server";
import { addWallet, readWhitelist } from "@/lib/whitelist-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    let body: {
      wallet?: string;
      followed?: boolean;
      liked?: boolean;
      commented?: boolean;
      reposted?: boolean;
    };
    try {
      body = (await request.json()) as typeof body;
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const wallet = typeof body.wallet === "string" ? body.wallet : "";
    if (!wallet.trim()) {
      return NextResponse.json(
        { error: "Wallet address is required." },
        { status: 400 }
      );
    }

    const engagement = {
      followed: Boolean(body.followed),
      liked: Boolean(body.liked),
      commented: Boolean(body.commented),
      reposted: Boolean(body.reposted),
    };

    const result = await addWallet(wallet, engagement);

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({
      message: "Application accepted",
      duplicate: Boolean(result.duplicate),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[whitelist] POST failed:", message);

    if (message.includes("Missing NEXT_PUBLIC_SUPABASE")) {
      return NextResponse.json(
        {
          error:
            "Server misconfigured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local, then restart the dev server.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Could not save wallet. Try again." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const secret = process.env.WHITELIST_ADMIN_SECRET;
  const provided = request.headers.get("x-admin-secret");

  if (!secret || provided !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const entries = await readWhitelist();
    return NextResponse.json({
      count: entries.length,
      wallets: entries.map((e) => e.wallet),
      entries,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[whitelist] GET failed:", message);
    return NextResponse.json(
      { error: "Could not load whitelist." },
      { status: 500 }
    );
  }
}
