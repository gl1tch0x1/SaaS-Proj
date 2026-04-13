import { Router } from "express";

import { getDb } from "../config/firebaseAdmin.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get(
  "/summary",
  asyncHandler(async (req, res) => {
    const scopedOrgId = req.userRole === "superadmin" && req.query.orgId ? String(req.query.orgId) : req.orgId;
    const [productsSnap, categoriesSnap, discountsSnap] = await Promise.all([
      getDb().collection("products").where("orgId", "==", scopedOrgId).get(),
      getDb().collection("categories").where("orgId", "==", scopedOrgId).get(),
      getDb().collection("discounts").where("orgId", "==", scopedOrgId).get()
    ]);

    const products = productsSnap.docs.map((d) => d.data());
    const totalProducts = products.length;
    const lowStock = products.filter((p) => Number(p.stock || 0) < 20).length;
    const published = products.filter((p) => p.status === "Published").length;

    res.json({
      data: [
        { title: "Products", value: String(totalProducts), delta: `${published} published` },
        { title: "Low Stock", value: String(lowStock), delta: "Needs attention" },
        { title: "Categories", value: String(categoriesSnap.size), delta: "Active groups" },
        { title: "Discounts", value: String(discountsSnap.size), delta: "Campaigns running" }
      ]
    });
  })
);

export default router;
