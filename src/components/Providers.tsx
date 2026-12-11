"use client";

// Supabaseの代わりにブラウザ内ストアで応答する層を取り付ける（src/lib/local を参照）
import "@/lib/local/install";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { ReactNode } from "react";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </AuthProvider>
  );
}
