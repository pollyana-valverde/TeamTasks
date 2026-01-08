import { Request, Response } from "express";
import { prisma } from "@/database/prisma.js";
import z from "zod";
import { AppError } from "@/utils/AppError.js";

class TasksController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      title: z.string().trim().min(1),
      description: z.string().optional(),
      priority: z.enum(["low", "medium", "high"]).optional(),
      assignedTo: z.uuid(),
      teamId: z.uuid(),
    });

    const { title, description, priority, assignedTo, teamId } =
      bodySchema.parse(req.body);

    const teamMember = await prisma.teamMembers.findFirst({
      where: {
        userId: assignedTo,
        teamId: teamId,
      },
    });

    if (!teamMember) {
      throw new AppError(
        "The assigned user is not a member of the specified team.",
        400
      );
    }

    const existingTask = await prisma.task.findFirst({
      where: {
        title,
        assignedTo,
      },
    });

    if (existingTask) {
      throw new AppError(
        "This user already has a task with the same title assigned.",
        409
      );
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        priority,
        assignedTo,
        teamId,
      },
    });

    return res.status(201).json(task);
  }

  async index(req: Request, res: Response) {
    const tasks = await prisma.task.findMany();
    return res.json(tasks);
  }

  async update(req: Request, res: Response) {
    const paramsSchema = z.object({
      id: z.uuid(),
    });

    const bodySchema = z.object({
      title: z.string().trim().min(3).optional(),
      description: z.string().trim().optional(),
      priority: z.enum(["low", "medium", "high"]).optional(),
      assignedTo: z.uuid().optional(),
    });

    const { id } = paramsSchema.parse(req.params);
    const { title, description, priority, assignedTo } = bodySchema.parse(
      req.body
    );

    const task = await prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new AppError("Task not found.", 404);
    }
    
    if (req.user?.role === "member" && 
      req.user?.id !== task.assignedTo) {
      throw new AppError(
        "You do not have permission to update this task.",
        403
      );
    }

    await prisma.task.update({
      where: { id },
      data: {
        title,
        description,
        priority,
        assignedTo,
      },
    });

    return res.send({ message: "Task updated successfully." });
  }

  async delete(req: Request, res: Response) {
    const paramsSchema = z.object({
      id: z.uuid(),
    });

    const { id } = paramsSchema.parse(req.params);

    const task = await prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new AppError("Task not found.", 404);
    }

    await prisma.task.delete({
      where: { id },
    });

    return res.send({ message: "Task deleted successfully." });
  }
}

export { TasksController };
