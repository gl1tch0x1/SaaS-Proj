import { getDb } from "../config/firebaseAdmin.js";

export async function requireUserContext(req, res, next) {
  const uid = req.user?.uid;
  if (!uid) return res.status(401).json({ message: "Unauthorized" });

  const claimsRole = req.user?.role;
  const claimsOrgId = req.user?.orgId;

  const userDoc = await getDb().collection("users").doc(uid).get();
  const profile = userDoc.exists ? userDoc.data() : {};

  const role = claimsRole || profile.role || "staff";
  const orgId = claimsOrgId || profile.orgId || null;

  if (!orgId) {
    return res.status(403).json({ message: "User is not assigned to an organization" });
  }

  req.userRole = role;
  req.orgId = orgId;
  req.userProfile = profile;
  next();
}
