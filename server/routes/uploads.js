import { Router } from "express";
import { getAuth } from "@clerk/express";
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";

const router = Router();
const BUCKET = "atomic";

const admin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

const requireAuth = (req, res, next) => {
  const { userId } = getAuth(req);
  if (!userId) return res.status(401).json({ error: "Unauthorized" });
  req.userId = userId;
  next();
};

router.post("/sign", requireAuth, async (req, res) => {
  const ext = String(req.body?.ext || "png").replace(/[^a-z0-9]/gi, "").slice(0, 5);
  const path = `userprofiles/${req.userId}/${crypto.randomUUID()}.${ext}`;

  const { data, error } = await admin.storage
    .from(BUCKET)
    .createSignedUploadUrl(path);

  if (error) return res.status(500).json({ error: error.message });
  res.json({ path, token: data.token });
});

export default router;