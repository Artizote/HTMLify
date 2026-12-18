import { APICall } from "@/lib/fetch/api";
import { TimedCache } from "@/lib/utils/cache";


const STATS_CACHE = new TimedCache(600);


export async function getAllStats() {
  let cachedStats = STATS_CACHE.get("ALL");
  if (cachedStats) return { data: cachedStats, error: null };
  const { response, error } = await APICall("/v1/stats");
  if (error) return { data: null, error };
  let result = await response?.json();
  STATS_CACHE.set("ALL", result);
  return { data: result, error: null };
}

export async function getResourceStats(resource: string) {
  let cachedStats = STATS_CACHE.get(resource);
  if (cachedStats) return { data: cachedStats, error: null };
  const { response, error } = await APICall("/v1/stats/" + resource);
  if (error) return { data: null, error };
  let result = await response?.json();
  STATS_CACHE.set(resource, result);
  return { data: result, error: null };
}

