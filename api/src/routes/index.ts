import { Router } from "express";
import { availabilityRouter } from "../modules/availability/availability.route.ts";
import { trainRouter } from "../modules/train/train.route.ts";

const router = Router();
router.use('/availability', availabilityRouter);
router.use('/trains', trainRouter);

export default router