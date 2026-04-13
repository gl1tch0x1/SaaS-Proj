import { Router } from "express";

import { asyncHandler } from "../utils/asyncHandler.js";
import { getAuth, getDb } from "../config/firebaseAdmin.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRoles } from "../middleware/roles.js";
import { requireUserContext } from "../middleware/userContext.js";

const router = Router();

router.post(
  "/sync-user",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { uid, email, name, phone_number: phoneNumber } = req.user;
    const db = getDb();
    const userRef = db.collection("users").doc(uid);
    const existing = await userRef.get();

    const payload = {
      uid,
      email: email || req.body.email || "",
      name: req.body.name || name || "",
      phone: req.body.phone || phoneNumber || "",
      role: existing.exists ? existing.data().role || "staff" : req.body.role || "staff",
      orgId: existing.exists ? existing.data().orgId || req.body.orgId || "default-org" : req.body.orgId || "default-org",
      updatedAt: new Date().toISOString()
    };

    if (!existing.exists) {
      payload.createdAt = new Date().toISOString();
    }

    await userRef.set(payload, { merge: true });
    res.json({ message: "User synced", user: payload });
  })
);

router.get(
  "/org-users",
  requireAuth,
  requireUserContext,
  requireRoles(["superadmin", "organization_admin"]),
  asyncHandler(async (req, res) => {
    const scopedOrgId = req.userRole === "superadmin" && req.query.orgId ? String(req.query.orgId) : req.orgId;
    const usersSnap = await getDb()
      .collection("users")
      .where("orgId", "==", scopedOrgId)
      .orderBy("updatedAt", "desc")
      .get();

    const users = usersSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json({ data: users });
  })
);

router.get(
  "/orgs",
  requireAuth,
  requireUserContext,
  requireRoles(["superadmin"]),
  asyncHandler(async (req, res) => {
    const usersSnap = await getDb().collection("users").get();
    const orgSet = new Set();
    usersSnap.forEach((doc) => {
      const orgId = doc.data().orgId;
      if (orgId) orgSet.add(orgId);
    });
    res.json({ data: Array.from(orgSet).sort() });
  })
);

router.get(
  "/me",
  requireAuth,
  requireUserContext,
  asyncHandler(async (req, res) => {
    res.json({
      user: {
        uid: req.user.uid,
        email: req.user.email || "",
        role: req.userRole || "staff",
        orgId: req.orgId,
        name: req.userProfile?.name || req.user.name || "",
        phone: req.userProfile?.phone || ""
      }
    });
  })
);

router.patch(
  "/users/:uid/access",
  requireAuth,
  requireUserContext,
  requireRoles(["superadmin"]),
  asyncHandler(async (req, res) => {
    const { uid } = req.params;
    const { role, orgId } = req.body;
    const allowedRoles = new Set(["superadmin", "organization_admin", "staff"]);

    if (!role || !allowedRoles.has(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }
    if (!orgId || typeof orgId !== "string") {
      return res.status(400).json({ message: "Invalid orgId" });
    }

    const userRef = getDb().collection("users").doc(uid);
    const userDoc = await userRef.get();
    if (!userDoc.exists) return res.status(404).json({ message: "User not found" });

    await userRef.set(
      {
        role,
        orgId,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    );

    const targetUser = await getAuth().getUser(uid);
    const existingClaims = targetUser.customClaims || {};
    await getAuth().setCustomUserClaims(uid, {
      ...existingClaims,
      role,
      orgId
    });

    res.json({ message: "User access updated", uid, role, orgId });
  })
);

router.post(
  "/revoke-session",
  requireAuth,
  requireUserContext,
  asyncHandler(async (req, res) => {
    const requestedUid = req.body.uid;
    const targetUid = requestedUid || req.user.uid;

    if (targetUid !== req.user.uid) {
      const canManage = req.userRole === "superadmin" || req.userRole === "organization_admin";
      if (!canManage) return res.status(403).json({ message: "Insufficient role permissions" });

      const targetUserDoc = await getDb().collection("users").doc(targetUid).get();
      if (!targetUserDoc.exists) return res.status(404).json({ message: "Target user not found" });

      if (req.userRole !== "superadmin" && targetUserDoc.data().orgId !== req.orgId) {
        return res.status(403).json({ message: "Cannot revoke users from another organization" });
      }
    }

    await getAuth().revokeRefreshTokens(targetUid);
    res.json({ message: "Session revoked", uid: targetUid });
  })
);

export default router;
