import { Router } from "express";

import { TaskHistoryController } from "@/controllers/task-history.controller.js";

import { ensureAuth } from "@/middlewares/ensure-auth.js";
import { verifyUserAuth } from "@/middlewares/verify-user-auth.js";

const tasksHistoryRoutes = Router();
const taskHistoryController = new TaskHistoryController();

tasksHistoryRoutes.use(ensureAuth);
tasksHistoryRoutes.use(verifyUserAuth(["member", "admin"]));

tasksHistoryRoutes.get("/:taskId/history", taskHistoryController.index);

export { tasksHistoryRoutes };