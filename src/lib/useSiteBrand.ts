import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { BRAND_NAME, BRAND_SHORT_NAME } from "@/lib/brand";
import defaultLogo from "@/assets/logo.jpeg";

type SiteBrand = { name: string; shortName: string; logoUrl: string };

const fallback: SiteBrand = { name: BRAND_NAME, shortName: BRAND_SHORT_NAME, logoUrl: defaultLogo };

let cached: SiteBrand | null = null;
let loadPromise: Promise<void> | null = null;
const subscribers = new Set<(brand: SiteBrand) => void>();

function applyBrand(platformName?: string | null, logoUrl?: string | null) {
  cached = {
    name: platformName || BRAND_NAME,
    shortName: platformName || BRAND_SHORT_NAME,
    logoUrl: logoUrl || defaultLogo,
  };
  subscribers.forEach((fn) => fn(cached!));
}

function ensureLoaded() {
  if (cached || loadPromise) return;
  loadPromise = apiRequest<{ platformName?: string; logoUrl?: string | null }>("/public/site-info")
    .then((r) => applyBrand(r.platformName, r.logoUrl))
    .catch(() => applyBrand(null, null));
}

export function useSiteBrand(): SiteBrand {
  const [brand, setBrand] = useState<SiteBrand>(cached ?? fallback);
  useEffect(() => {
    ensureLoaded();
    subscribers.add(setBrand);
    if (cached) setBrand(cached);
    return () => void subscribers.delete(setBrand);
  }, []);
  return brand;
}
