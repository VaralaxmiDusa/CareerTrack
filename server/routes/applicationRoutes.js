import { Router } from "express";
import {
  createApplication,
  deleteApplication,
  getApplication,
  getApplications,
  updateApplication
} from "../controllers/applicationController.js";

const router = Router();

router.route("/")
  .get(getApplications)
  .post(createApplication);

router.route("/:id")
  .get(getApplication)
  .put(updateApplication)
  .delete(deleteApplication);

export default router;
