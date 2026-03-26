import { Router, type IRouter } from "express";
import healthRouter from "./health";
import emissionsRouter from "./emissions";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/emissions", emissionsRouter);

export default router;
