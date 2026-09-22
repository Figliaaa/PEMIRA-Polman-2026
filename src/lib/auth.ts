import { SignJWT, jwtVerify } from 'jose';

const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET || 'pemira-polman-super-secret-key-2026');

export async function createVotingSession(nim: string) {
  return await new SignJWT({ nim })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('10m') // Token berlaku 10 menit
    .sign(SECRET_KEY);
}

export async function verifyVotingSession(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    return payload as { nim: string };
  } catch {
    return null;
  }
}