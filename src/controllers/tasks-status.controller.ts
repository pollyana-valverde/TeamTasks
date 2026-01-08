import { Request, Response } from "express";
import { prisma } from "@/database/prisma.js";
import z from "zod";
import { AppError } from "@/utils/AppError.js";

export class TasksStatusController {
  async update(req: Request, res: Response) {
    const paramsSchema = z.object({
      id: z.uuid(),
    });

    const bodySchema = z.object({
      newStatus: z.enum(["pending", "in_progress", "completed"]),
      changedBy: z.uuid(),
    });

    const { id } = paramsSchema.parse(req.params);
    const { newStatus, changedBy } = bodySchema.parse(req.body);

    const task = await prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    const oldStatus = task.status;

     if (req.user?.role === "member" && 
      req.user?.id !== task.assignedTo) {
      throw new AppError(
        "You do not have permission to update this task.",
        409
      );
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: { status: newStatus },
    });

    await prisma.taskHistory.create({
      data: {
        taskId: id,
        changedBy,
        oldStatus,
        newStatus,
      },
    });

    return res.json(updatedTask);
  }

  async filterStatus(req: Request, res: Response) {
    const querySchema = z.object({
      status: z.enum(["pending", "in_progress", "completed"])
    });

    const { status } = querySchema.parse(req.query);

    const tasks = await prisma.task.findMany({
      where: { status },
    });

    return res.json(tasks);
  }

  async filterPriority(req: Request, res: Response) {
    const querySchema = z.object({
      priority: z.enum(["low", "medium", "high"]),
    });

    const { priority } = querySchema.parse(req.query);

    const tasks = await prisma.task.findMany({
      where: { priority },
    });

    return res.json(tasks);
  }
}
