import { Router } from "express";
import { testResponse } from "../controllers/test.controller.js";

const router = Router();

router.get("/", testResponse);

export default router;
