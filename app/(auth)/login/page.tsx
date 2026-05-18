import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Đăng nhập – VinaFin",
};

export default function LoginPage() {
  return (
    <div className="flex h-screen w-full items-center justify-center p-4">
      <LoginForm />
    </div>
  );
}
