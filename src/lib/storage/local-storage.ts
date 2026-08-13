import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, normalize, resolve, sep } from "node:path";
import type { StorageProvider } from "@/lib/storage/types";

/**
 * Files live outside `public/` — an upload is never web-accessible by
 * guessing its path, only through an authenticated route that decides
 * whether the requester may see it. `root` matches `.gitignore`'s
 * `/storage` entry.
 */
const root = resolve(process.cwd(), "storage", "uploads");

/** Rejects any key that would resolve outside `root` (path traversal). */
function safePath(key: string) {
  const target = normalize(join(root, key));
  if (target !== root && !target.startsWith(root + sep)) {
    throw new Error(`Unsafe storage key: "${key}"`);
  }
  return target;
}

export const localStorageProvider: StorageProvider = {
  async put(key, data) {
    const path = safePath(key);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, data);
    return { path: key };
  },

  async get(key) {
    try {
      return await readFile(safePath(key));
    } catch {
      return null;
    }
  },

  async delete(key) {
    await rm(safePath(key), { force: true });
  },
};
