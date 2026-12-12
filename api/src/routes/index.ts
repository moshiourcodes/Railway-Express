import { Router } from "express";
import { userRouter } from "../modules/identity/user.routes.ts";
import { availabilityRouter } from "../modules/availability/availability.route.ts";
import { trainRouter } from "../modules/train/train.route.ts";
import { paymentRouter } from "../modules/payment/payment.route.ts";

const router = Router();
router.use('/admin', userRouter);
router.use('/availability', availabilityRouter);
router.use('/payments', paymentRouter);
router.use('/trains', trainRouter);

export default router;