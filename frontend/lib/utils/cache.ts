
/**
 * Timed Cache Item
 */
class TimedCacheItem<T = any> { 

  expiry: number;
  value: T;

  constructor(ttl: number, value: T) {
    this.expiry = Date.now() / 1000 + ttl;
    this.value = value;
  }

  isExpired(): boolean {
    return this.expiry < Date.now() / 1000;
  }
}


/**
 * Timed Cache
 */
class TimedCache<T = any> {

  private ttl: number;
  private cache: Map<string, TimedCacheItem<T>>;
  
  constructor(ttl: number = 300) {
    this.ttl = ttl;
    this.cache = new Map();
  }

  get(key: string): T | undefined {
    const item = this.cache.get(key);
    if (item && !item.isExpired()) {
      return item.value;
    }
    this.clear(key);
  }

  set(key: string, value: T) {
    this.cache.set(key, new TimedCacheItem(this.ttl, value));
  }

  clear(key: string | undefined) {
    if (key) {
      this.cache.delete(key);
      return;
    }
    this.cache.clear();
  }
}


export { TimedCacheItem, TimedCache };
