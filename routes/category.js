import express from "express";
import * as controller from "../controllers/category.js";
import passport from "passport";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get(
  "/",
  passport.authenticate("jwt", { session: false }),
  controller.getAll,
);
router.get(
  "/:id",
  passport.authenticate("jwt", { session: false }),
  controller.getById,
);
router.delete(
  "/:id",
  passport.authenticate("jwt", { session: false }),
  controller.remove,
);
router.post(
  "/",
  upload.single("image"),
  passport.authenticate("jwt", { session: false }),
  controller.create,
);
router.patch(
  "/:id",
  upload.single("image"),
  passport.authenticate("jwt", { session: false }),
  controller.update,
);

export default router;
