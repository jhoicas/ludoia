import { LRUCache } from "lru-cache";

const cache = new LRUCache<string, number>({ max: 5000, ttl: 60_000 });

function clientIp(req: Request) {
  // Nginx fija x-real-ip. En x-forwarded-for solo el último valor lo escribe nuestro proxy;
  // los anteriores los puede inventar el visitante.
  return (
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ||
    "unknown"
  );
}

/** true si la petición puede continuar. Cada `scope` lleva su propia cuenta por minuto. */
export function allow(req: Request, scope: string, limit: number): boolean {
  const key = `${scope}:${clientIp(req)}`;
  const used = (cache.get(key) ?? 0) + 1;
  cache.set(key, used, { noUpdateTTL: true });
  return used <= limit;
}
