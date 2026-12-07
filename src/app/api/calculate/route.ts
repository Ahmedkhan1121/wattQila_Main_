import { NextResponse } from "next/server";
import { APPLIANCES } from "@/data/appliances";
import { VALID_EXPANSION_TIERS, expansionCapacity } from "@/data/products";
import { listProducts } from "@/lib/catalog";
import { enforceRateLimit } from "@/lib/rateLimit";
import { readJsonObject } from "@/lib/requestBody";

export async function POST(request: Request) {
  const attempt = await enforceRateLimit("calculator", request.headers, 60, 60 * 1000);
  if (!attempt.allowed) {
    return NextResponse.json({ error: "Too many calculation requests. Please try again shortly." }, {
      status: 429, headers: { "Retry-After": String(attempt.retryAfterSeconds) },
    });
  }
  const parsed = await readJsonObject(request, 16 * 1024);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  const body = parsed.body;

  const durationHours =
    typeof body.hours === "number" && Number.isFinite(body.hours)
      ? body.hours
      : 6;
  if (durationHours <= 0 || durationHours > 168) {
    return NextResponse.json(
      { error: "Hours must be between 1 and 168" },
      { status: 400 }
    );
  }

  const counts: Record<string, number> = {};
  let totalWatts = 0;
  if (body.appliances && typeof body.appliances === "object") {
    for (const [id, count] of Object.entries(body.appliances)) {
      const found = APPLIANCES.find((a) => a.id === id);
      if (found && typeof count === "number" && count > 0 && count <= 100) {
        counts[id] = count;
        totalWatts += found.watts * count;
      }
    }
  }

  // Appliances with compressors need extra headroom for their starting spike.
  let surgeWatts = totalWatts;
  if (counts["refrigerator"]) surgeWatts += 350 * counts["refrigerator"];
  if (counts["air-conditioner"]) surgeWatts += 900 * counts["air-conditioner"];

  const neededWh = Math.round(totalWatts * durationHours * 1.2);

  // Pick the smallest station + expansion tier that covers continuous load,
  // surge and buffered energy. Positional indices previously recommended an
  // underpowered 1,800W / 1,024Wh unit for heavy loads.
  const products = await listProducts();
  const candidates = products.map((product) => {
    const tiers = product.expandable ? VALID_EXPANSION_TIERS : [0];
    const tier =
      tiers.find(
        (value) => product.capacityWh + expansionCapacity(value) >= neededWh
      ) ?? tiers[tiers.length - 1];
    const configuredWh = product.capacityWh + expansionCapacity(tier);
    return {
      product,
      tier,
      configuredWh,
      powerOk: product.acContinuousW >= totalWatts,
      surgeOk: product.surgeW >= surgeWatts,
      energyOk: configuredWh >= neededWh,
    };
  });

  const adequate = candidates
    .filter((c) => c.powerOk && c.surgeOk && c.energyOk)
    .sort((a, b) => a.configuredWh - b.configuredWh || a.product.price - b.product.price);

  const selected =
    adequate[0] ||
    [...candidates].sort(
      (a, b) =>
        b.configuredWh - a.configuredWh ||
        b.product.acContinuousW - a.product.acContinuousW
    )[0];

  const warnings: string[] = [];
  if (!selected.powerOk || !selected.surgeOk) {
    warnings.push(
      "The load or starting surge exceeds this station. Multiple units or a custom setup are required."
    );
  }
  if (!selected.energyOk) {
    warnings.push(
      "The requested runtime exceeds the largest available configuration. Reduce runtime or use additional storage."
    );
  }

  return NextResponse.json({
    continuousWatts: totalWatts,
    surgeWatts,
    durationHours,
    requiredWh: neededWh,
    recommendedStation: selected.product,
    recommendedExpansionTier: selected.tier,
    configuredCapacityWh: selected.configuredWh,
    ...(warnings.length && { warning: warnings.join(" ") }),
  });
}
