"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function LogoutButton() {
  const router = useRouter();
  const [error, setError] = useState("");
  return <div>
    <button className="text-cyber underline" onClick={async () => {
      try {
        const result = await authClient.signOut();
        if (result.error) throw new Error();
        router.replace("/login");
        router.refresh();
      } catch { setError("Gagal keluar. Coba lagi."); }
    }}>Keluar</button>
    {error && <p role="alert">{error}</p>}
  </div>;
}
