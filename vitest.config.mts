import { defineConfig } from "vitest/config";
import { config } from "dotenv";

config({ path: ".env.local", quiet: true });
const url = new URL(process.env.DATABASE_URL ?? "");
if (!["localhost", "127.0.0.1"].includes(url.hostname) || url.pathname !== "/wonlandia") {
  throw new Error("Tes integrasi hanya boleh memakai database wonlandia lokal.");
}
export default defineConfig({
  test: { environment: "node", include: ["tests/**/*.test.ts"], fileParallelism: false },
});
