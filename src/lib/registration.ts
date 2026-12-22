import { z } from "zod";
import { Prisma } from "@prisma/client";
import { hashPassword } from "better-auth/crypto";
import { db } from "./db";
import { CODE_RE, normalizeCode } from "./codes";
import { HttpError } from "./http";

export const registrationSchema = z.object({
  username: z.string().trim().toLowerCase().regex(/^[a-z0-9_.]{3,30}$/),
  email: z.email().max(254).transform((s) => s.toLowerCase()),
  password: z.string().min(8).max(128).regex(/[A-Za-z]/).regex(/\d/),
  kode: z.string().transform(normalizeCode).refine((s) => CODE_RE.test(s)),
}).strict();

export async function registerPlayer(input: unknown) {
  const parsed = registrationSchema.safeParse(input);
  if (!parsed.success) throw new HttpError(400, "Periksa username, email, password, dan format kode.");
  const { username, email, password, kode } = parsed.data;
  const passwordHash = await hashPassword(password);
  try {
    return await db.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          username, displayUsername: username, name: username, email, role: "PLAYER",
        },
      });
      const claim = await tx.boneka.updateMany({
        where: {
          code: kode, ownerId: null, activatedAt: null,
          OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
        },
        data: { ownerId: user.id, activatedAt: new Date() },
      });
      if (claim.count !== 1) throw new HttpError(409, "Kode tidak tersedia, sudah dipakai, atau kedaluwarsa.");
      await tx.account.create({
        data: { userId: user.id, accountId: user.id, providerId: "credential", password: passwordHash },
      });
      await tx.dashboard.create({ data: { ownerId: user.id, city: `Kota ${username}` } });
      await tx.auditLog.create({ data: { actorId: user.id, action: "BONEKA_ACTIVATED", targetId: kode } });
      return { username: user.username };
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new HttpError(409, "Akun atau kode tidak tersedia.");
    }
    throw error;
  }
}
