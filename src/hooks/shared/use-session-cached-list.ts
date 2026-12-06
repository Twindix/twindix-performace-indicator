import { useCallback, useEffect, useState } from "react";

import { runAction } from "@/lib/api";
import type { CacheEntry, UseSessionCachedListOptions } from "@/interfaces";

/**
 * Cross-mount cached list fetcher, shared by every view that reads the same `key`.
 *
 * Use for small lookup lists (users-lite, projects-lite, a project's sprints) that several
 * views need. The first mount fetches; later mounts read the cache. `ttlMs` makes an entry
 * go stale after a while; `refetch`, `invalidateCachedList` and `seedCachedList` let other
 * code refresh it, and every mounted reader re-renders with the new data.
 *
 *   const { data, isLoading, refetch } = useSessionCachedList("users.lite", () => ..., {
 *       errorFallback: "Failed to load users",
 *       context: "users.listLite",
 *   });
 */

const cache = new Map<string, CacheEntry>();
const subscribers = new Map<string, Set<() => void>>();

const notify = (key: string) => {
    subscribers.get(key)?.forEach((fn) => fn());
};

const ensureEntry = (key: string): CacheEntry => {
    let entry = cache.get(key);
    if (!entry) {
        entry = { data: null, at: 0, inflight: null };
        cache.set(key, entry);
    }
    return entry;
};

const isFresh = (entry: CacheEntry | undefined, ttlMs?: number): boolean =>
    !!entry && entry.data !== null && (ttlMs === undefined || Date.now() - entry.at < ttlMs);

/** Put data in the cache from outside (e.g. a list another request already fetched). */
export const seedCachedList = <T>(key: string, data: T[]) => {
    const entry = ensureEntry(key);
    entry.data = data;
    entry.at = Date.now();
    notify(key);
};

/** Drop every cached list whose key starts with `prefix`, so the next read fetches fresh. */
export const invalidateCachedList = (prefix: string) => {
    for (const [key, entry] of cache) {
        if (!key.startsWith(prefix)) continue;
        entry.data = null;
        entry.inflight = null;
        notify(key);
    }
};

export function useSessionCachedList<T>(
    key: string,
    fetcher: () => Promise<T[]>,
    options: UseSessionCachedListOptions = {},
) {
    const { enabled = true, ttlMs, ...runOptions } = options;
    const [, forceTick] = useState(0);

    // Subscribe to cache updates for this key so changes elsewhere re-render us.
    useEffect(() => {
        let set = subscribers.get(key);
        if (!set) {
            set = new Set();
            subscribers.set(key, set);
        }
        const onChange = () => forceTick((n) => n + 1);
        set.add(onChange);
        return () => {
            set!.delete(onChange);
        };
    }, [key]);

    const load = useCallback(() => {
        const entry = ensureEntry(key);
        const promise = runAction(() => fetcher(), runOptions).then((result) => (result ?? []) as unknown[]);
        entry.inflight = promise;
        notify(key);
        promise
            .then((data) => {
                entry.data = data;
                entry.at = Date.now();
            })
            .finally(() => {
                entry.inflight = null;
                notify(key);
            });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    // Fetch on a cache miss (or a stale entry) when nothing is already in flight.
    const entry = cache.get(key);
    const fresh = isFresh(entry, ttlMs);
    useEffect(() => {
        if (!enabled || fresh || cache.get(key)?.inflight) return;
        load();
    }, [key, enabled, fresh, load]);

    const refetch = useCallback(() => {
        ensureEntry(key).data = null;
        load();
    }, [key, load]);

    const data = enabled && fresh ? (entry!.data as T[]) : [];
    const isLoading = enabled && !fresh && !!entry?.inflight;

    return { data, isLoading, refetch };
}
