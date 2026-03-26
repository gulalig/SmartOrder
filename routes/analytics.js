import express from "express";
import * as controller from "../controllers/analytics.js";
import passport from "passport";

const router = express.Router();

router.get(
    "/overview",
    passport.authenticate("jwt", { session: false }),
    controller.overview,
);
router.get(
    "/analytics",
    passport.authenticate("jwt", { session: false }),
    controller.analytics,
);

export default router;
