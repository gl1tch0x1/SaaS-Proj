import { Router } from "express";

import { getDb } from "../config/firebaseAdmin.js";
import { requireRoles } from "../middleware/roles.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { search = "", status = "All", date } = req.query;
    const scopedOrgId = req.userRole === "superadmin" && req.query.orgId ? String(req.query.orgId) : req.orgId;
    const snapshot = await getDb().collection("products").where("orgId", "==", scopedOrgId).orderBy("createdAt", "desc").get();
    const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    const filtered = items.filter((item) => {
      const matchesSearch = String(item.name || "").toLowerCase().includes(String(search).toLowerCase());
      const matchesStatus = status === "All" || item.status === status;
      const matchesDate = !date || String(item.added || "").slice(0, 10) === String(date);
      return matchesSearch && matchesStatus && matchesDate;
    });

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
    const ref = await getDb().collection("products").add(payload);
    res.status(201).json({ id: ref.id, ...payload });
  })
);

export default router;
