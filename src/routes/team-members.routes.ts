import { Router } from "express";

import { TeamMembersController } from "@/controllers/team-members.controller.js";

import { ensureAuth } from "@/middlewares/ensure-auth.js";
import { verifyUserAuth } from "@/middlewares/verify-user-auth.js";

const teamMembersRoutes = Router();
const teamMembersController = new TeamMembersController();

teamMembersRoutes.use(ensureAuth);

teamMembersRoutes.post(
  "/",
  verifyUserAuth(["admin"]),
  teamMembersController.create
);
teamMembersRoutes.delete(
  "/:id",
  verifyUserAuth(["admin"]),
  teamMembersController.delete
);

teamMembersRoutes.get(
  "/:team_id/show",
  verifyUserAuth(["admin", "member"]),
  teamMembersController.show
);

export { teamMembersRoutes };
