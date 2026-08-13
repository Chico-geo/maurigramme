/**
 * Storage is behind an interface from day one — the same reasoning
 * `docs/architecture.md` already applies to payments. Nothing that calls
 * this cares whether bytes end up on local disk or a future S3-compatible
 * bucket; only the provider implementation changes, never the caller.
 */
export type StorageProvider = {
  /** Returns the stored object's key/path — never a credential or signed secret. */
  put(key: string, data: Buffer): Promise<{ path: string }>;
  get(key: string): Promise<Buffer | null>;
  delete(key: string): Promise<void>;
};
