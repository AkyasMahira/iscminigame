import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Login — WONLANDIA",
};

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <AuthForm mode="login" />
      </main>
    </>
  );
}
