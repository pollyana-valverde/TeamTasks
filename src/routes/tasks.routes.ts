import { Router } from "express";

import { TasksController } from "@/controllers/tasks.controller.js";
import { TasksStatusController } from "@/controllers/tasks-status.controller.js";

const tasksRoutes = Router();
const tasksController = new TasksController();
const tasksStatusController = new TasksStatusController();

tasksRoutes.post("/", tasksController.create);
tasksRoutes.get("/", tasksController.index);
tasksRoutes.put("/:id", tasksController.update);
tasksRoutes.delete("/:id", tasksController.delete);

tasksRoutes.patch("/:id/status", tasksStatusController.update);
tasksRoutes.get("/status", tasksStatusController.filterStatus);
tasksRoutes.get("/priority", tasksStatusController.filterPriority);

export { tasksRoutes };
