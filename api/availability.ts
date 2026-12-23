// GET /api/availability?client=<id> : quelles pièces sont encore disponibles.
// Le paramètre client sert uniquement à ne pas compter comme « réservées » les pièces que
// ce visiteur est lui-même en train de payer.
import { computeAvailability, loadSales, type Sales } from "./_lib/sales.js";
import { getStripe } from "./_lib/stripe.js";

const TTL_MS = 30_000;
let cache: { at: number; sales: Sales } | null = null;

export async function GET(request: Request) {
  try {
    if (!cache || Date.now() - cache.at > TTL_MS) {
      cache = { at: Date.now(), sales: await loadSales(getStripe()) };
    }
    const client = new URL(request.url).searchParams.get("client")?.slice(0, 64) || undefined;
    return Response.json(
      { items: computeAvailability(cache.sales, undefined, client) },
      { headers: { "Cache-Control": "private, max-age=15" } },
    );
  } catch (error) {
    console.error("availability:", error);
    return Response.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
