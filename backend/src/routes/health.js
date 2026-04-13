import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "soltech-api",
    uptimeSeconds: process.uptime()
  });
});

export default router;
