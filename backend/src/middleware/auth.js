import jwt from "jsonwebtoken";

export function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: { message: "Unauthorized" } });
  }
  const token = header.slice("Bearer ".length).trim();
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET); // decode değil verify
    req.user = { id: payload.sub };
    next();
  } catch {
    return res.status(401).json({ error: { message: "Unauthorized" } });
  }
}