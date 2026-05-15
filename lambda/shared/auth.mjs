import { firebaseAuth } from "./firebase-admin.mjs";

export async function verifyToken(event) {
  const authHeader = event.headers?.authorization || event.headers?.Authorization || "";
  const token = authHeader.replace("Bearer ", "");
  if (!token) return null;
  try {
    const decoded = await firebaseAuth.verifyIdToken(token, true);
    if (!decoded.email || decoded.email_verified !== true) return null;
    return decoded;
  } catch {
    return null;
  }
}
