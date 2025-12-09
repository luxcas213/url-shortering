import express from "express";
import {
  createUrl,
  getUrls,
  getUrl,
  updateUrl,
  deleteUrl,
  redirectUrl,
} from "../controllers/url.js";

const router = express.Router();

router.get("/health", (req, res) => {
  res.send("API is working");
});

router.post("/urls", createUrl);
router.get("/urls", getUrls);
router.get("/urls/:id", getUrl);
router.put("/urls/:id", updateUrl);
router.delete("/urls/:id", deleteUrl);

router.get("/:shortUrl", redirectUrl);

export default router;