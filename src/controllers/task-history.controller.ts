import { Request, Response } from "express";
import { prisma } from "@/database/prisma.js";
import z from "zod";
import { AppError } from "@/utils/AppError.js";

class TaskHistoryController {
  async index(req: Request, res: Response) {
    const paramsSchema = z.object({
      taskId: z.uuid(),
    });

    const { taskId } = paramsSchema.parse(req.params);

    const task = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    const taskHistory = await prisma.task.findUnique({
      where: {id: taskId },
      select: {
        id: true,
        title: true,
        taskHistories: {
            select: {
                id: true,
                oldStatus: true,
                newStatus: true,
                changedAt: true,
                changedBy: true,
                user: {
                    select: {
                        name: true,
                        email: true,
                    }
                }
            },
            orderBy: {
                changedAt: 'desc',
            },
        }
      }
    });

    return res.json(taskHistory);
  }
}

export { TaskHistoryController };