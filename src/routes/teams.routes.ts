import { Router } from "express";

import { TeamsController } from "@/controllers/teams.controller.js";

import { ensureAuth } from "@/middlewares/ensure-auth.js";
import { verifyUserAuth } from "@/middlewares/verify-user-auth.js";

const teamsRoutes = Router();
const teamsController = new TeamsController();

teamsRoutes.use(ensureAuth);
teamsRoutes.use(verifyUserAuth(["admin"]));

teamsRoutes.post("/", teamsController.create);
teamsRoutes.get("/", teamsController.index);
teamsRoutes.put("/:id", teamsController.update);
teamsRoutes.delete("/:id", teamsController.delete);

export { teamsRoutes };