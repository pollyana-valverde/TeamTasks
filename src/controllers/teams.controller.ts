import { Request, Response } from "express";
import { prisma } from "@/database/prisma.js";
import z from "zod";
import { AppError } from "@/utils/AppError.js";

class TeamsController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      name: z.string().min(3),
      description: z.string().optional(),
    });

    const { name, description } = bodySchema.parse(req.body);

    const existingTeam = await prisma.team.findFirst({
      where: {
        name,
      },
    });

    if (existingTeam) {
      throw new AppError("A team with this name already exists.", 409);
    }

    const team = await prisma.team.create({
      data: {
        name,
        description,
      },
    });

    return res.status(201).json(team);
  }

  async index(req: Request, res: Response) {
    const teams = await prisma.team.findMany();
    return res.status(200).json(teams);
  }

  async update(req: Request, res: Response) {
    const paramsSchema = z.object({
      id: z.uuid(),
    });

    const bodySchema = z.object({
      name: z.string().trim().min(3).optional(),
      description: z.string().trim().optional(),
    });

    const { id } = paramsSchema.parse(req.params);
    const { name, description } = bodySchema.parse(req.body);

    const team = await prisma.team.findUnique({
      where: { id },
    });

    if (!team) {
      throw new AppError("Team not found.", 404);
    }

    if (name) {
      const existingTeam = await prisma.team.findFirst({
        where: {
          name,
          NOT: { id },
        },
      });

      if (existingTeam) {
        throw new AppError("A team with this name already exists.", 409);
      }
    }

    const updatedTeam = await prisma.team.update({
      where: { id },
      data: {
        name,
        description,
        updatedAt: new Date(),
      },
    });

    return res.status(200).json(updatedTeam);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;

    const team = await prisma.team.findUnique({
      where: { id },
    });

    if (!team) {
      throw new AppError("Team not found.", 404);
    }

    await prisma.team.delete({
      where: { id },
    });

    return res.send({ message: "Team deleted successfully." });
  }
}

export { TeamsController };
