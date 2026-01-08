import { Router } from "express";

import { usersRoutes } from "./users.routes.js";
import { sessionsRoutes } from "./sessions.routes.js";
import { teamsRoutes } from "./teams.routes.js";
import { teamMembersRoutes } from "./team-members.routes.js";
import { tasksRoutes } from "./tasks.routes.js";
import { tasksHistoryRoutes } from "./task-history.routes.js";

const routes = Router();

routes.use("/users", usersRoutes);
routes.use("/sessions", sessionsRoutes);
routes.use("/teams", teamsRoutes);
routes.use("/team-members", teamMembersRoutes);
routes.use("/tasks", tasksRoutes);
routes.use("/task-history", tasksHistoryRoutes);

export { routes };