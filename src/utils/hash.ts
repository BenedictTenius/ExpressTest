import bcrypt from 'bcrypt';

const DEFAULT_ROUNDS = 12;

export async function hashPassword(plain: string) {
  const salt = await bcrypt.genSalt(DEFAULT_ROUNDS);
  const hash = await bcrypt.hash(plain, salt);
  return { salt, hash };
}


export async function verifyPassword(plain: string, salt: string, expectedHash: string) {
  const hashed = await bcrypt.hash(plain, salt);
  return hashed === expectedHash;
}
