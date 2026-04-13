import { Router } from "express";

import { getDb } from "../config/firebaseAdmin.js";
import { requireRoles } from "../middleware/roles.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { search = "" } = req.query;
    const scopedOrgId = req.userRole === "superadmin" && req.query.orgId ? String(req.query.orgId) : req.orgId;
    const snapshot = await getDb().collection("categories").where("orgId", "==", scopedOrgId).orderBy("createdAt", "desc").get();
    const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    const filtered = items.filter((item) => String(item.name || "").toLowerCase().includes(String(search).toLowerCase()));
    res.json({ data: filtered });
  })
);

router.post(
  "/",
  requireRoles(["superadmin", "organization_admin"]),
  asyncHandler(async (req, res) => {
    const payload = {
      ...req.body,
      orgId: req.orgId,
      createdAt: new Date().toISOString(),
      added: req.body.added || new Date().toISOString().slice(0, 10)
    };
    const ref = await getDb().collection("categories").add(payload);
    res.status(201).json({ id: ref.id, ...payload });
  })
);

export default router;
