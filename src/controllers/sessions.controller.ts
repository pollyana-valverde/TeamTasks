import { Request, Response } from "express";
import { authConfig } from "@/configs/auth.js";
import { prisma } from "@/database/prisma.js";
import { compare } from "bcrypt";
import { AppError } from "@/utils/AppError.js";
import z from "zod";
import jwt from "jsonwebtoken";

class SessionsController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      email: z.email(),
      password: z.string().min(6),
    });

    const { email, password } = bodySchema.parse(req.body);

    const user = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    if (!user) {
      throw new AppError("Invalid email or password.", 401);
    }

    const passwordMatches = await compare(password, user.password);

    if (!passwordMatches) {
      throw new AppError("Invalid email or password.", 401);
    }

    const { secret, expiresIn } = authConfig.jwt;

    if (!secret) {
      throw new AppError("JWT secret is not defined.", 500);
    }

    const token = jwt.sign({ role: user.role ?? "member" }, secret, {
      subject: String(user.id),
      expiresIn: Number(expiresIn),
    });

    const { password: _, ...userWithoutPassword } = user;

    return res.status(200).json({ token, user: userWithoutPassword });
  }
}

export { SessionsController };