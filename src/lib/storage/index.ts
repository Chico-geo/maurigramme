import { localStorageProvider } from "@/lib/storage/local-storage";
import type { StorageProvider } from "@/lib/storage/types";

export type { StorageProvider };

/**
 * Only one provider exists today (local disk) — no cloud storage credential
 * has been supplied. When one is, it's added here as another `StorageProvider`
 * implementation and selected by environment, without touching any caller.
 */
export const storage: StorageProvider = localStorageProvider;
