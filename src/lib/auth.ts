import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { username } from "better-auth/plugins";
import { db } from "./db";

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: 8, maxPasswordLength: 128 },
  user: { additionalFields: { role: { type: "string", defaultValue: "PLAYER", input: false } } },
  plugins: [username({ immutableUsername: true })],
  disabledPaths: ["/sign-in/email", "/sign-up/email", "/is-username-available"],
});
