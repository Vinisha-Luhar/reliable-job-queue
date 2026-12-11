import {Router} from "express";

import {createJobController} from "./controllers/job_controller.js";
import {createJobSchema} from "./validators/create_job_validator.js";
import {validateRequest} from "../../shared/middleware/validate_request_middleware.js";
import {asyncHandler} from "../../shared/utils/async_handler.js";

const router = Router();

router.post("/", validateRequest(createJobSchema), asyncHandler(createJobController));

export default router;

