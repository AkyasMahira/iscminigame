import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Create Account — WONLANDIA",
};

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <AuthForm mode="register" />
      </main>
    </>
  );
}
