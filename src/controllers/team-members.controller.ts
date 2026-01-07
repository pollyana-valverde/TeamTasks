import { Request, Response } from "express";
import { prisma } from "@/database/prisma.js";
import z from "zod";
import { AppError } from "@/utils/AppError.js";

class TeamMembersController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      userId: z.uuid(),
      teamId: z.uuid(),
    });

    const { userId, teamId } = bodySchema.parse(req.body);

    const existingMember = await prisma.teamMembers.findFirst({
      where: {
        userId,
      },
    });

    if (existingMember) {
      throw new AppError("This user is already a member of the team.", 409);
    }

    const teamMember = await prisma.teamMembers.create({
      data: {
        userId,
        teamId,
      },
    });

    return res.status(201).json(teamMember);
  }

  async delete(req: Request, res: Response) {
    const paramsSchema = z.object({
      id: z.uuid(),
    });

    const { id } = paramsSchema.parse(req.params);

    const teamMember = await prisma.teamMembers.findUnique({
      where: { id },
    });

    if (!teamMember) {
      throw new AppError("Team member not found.", 404);
    }

    await prisma.teamMembers.delete({
      where: { id },
    });

    return res.send({ message: "Team member deleted successfully." });
  }

  async show(req: Request, res: Response) {
    const paramsSchema = z.object({
      team_id: z.uuid(),
    });

    const { team_id } = paramsSchema.parse(req.params);

    const team = await prisma.team.findUnique({
      where: { id: team_id },
      select: {
        id: true,
        name: true,
        teamMembers: {
          select: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!team) {
      throw new AppError("Team not found.", 404);
    }

    if (team.teamMembers.length === 0) {
      throw new AppError("No members found for this team.", 404);
    }

    const response = {
      team_id: team.id,
      team_name: team.name,
      members: team.teamMembers.map((member) => member.user),
    };

    return res.status(200).json(response);
  }
}

export { TeamMembersController };
