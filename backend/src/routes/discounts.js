import { Router } from "express";

import { getDb } from "../config/firebaseAdmin.js";
import { requireRoles } from "../middleware/roles.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const scopedOrgId = req.userRole === "superadmin" && req.query.orgId ? String(req.query.orgId) : req.orgId;
    const snapshot = await getDb().collection("discounts").where("orgId", "==", scopedOrgId).orderBy("createdAt", "desc").get();
    const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.json({ data: items });
  })
);

router.post(
  "/",
  requireRoles(["superadmin", "organization_admin"]),
  asyncHandler(async (req, res) => {
    const payload = {
      ...req.body,
      orgId: req.orgId,
      createdAt: new Date().toISOString()
    };
    const ref = await getDb().collection("discounts").add(payload);
    res.status(201).json({ id: ref.id, ...payload });
  })
);

export default router;
