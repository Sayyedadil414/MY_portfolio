/**
 * Sirf ADMIN_API_KEY header wale requests ko allow karta hai.
 */
export function requireAdmin(req, res, next) {
  const key =
    req.headers["x-admin-api-key"] || req.headers["authorization"]?.replace(/^Bearer\s+/i, "");
  const expected = process.env.ADMIN_API_KEY;
  if (!expected || !key || key !== expected) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}
