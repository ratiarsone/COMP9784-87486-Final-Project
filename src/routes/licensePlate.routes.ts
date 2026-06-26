import { Router } from "express";
import {
  assignPlate,
  revokePlate,
  verifyLicensePlate,
  verifyVin,
} from "../controllers/licensePlate.controller.js";

const router = Router();

router.put("/assign/:vin", assignPlate);
router.post("/revoke/:vin", revokePlate);
router.get("/verify-vin/:vin", verifyVin);
router.get("/verify-license-plate/:licensePlate", verifyLicensePlate);

export default router;
