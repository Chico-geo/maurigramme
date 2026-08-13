import bcrypt from "bcryptjs";

// 12 rounds: OWASP's current floor for bcrypt, cheap enough not to stall a
// login request.
const SALT_ROUNDS = 12;

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
