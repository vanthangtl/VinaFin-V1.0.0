import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đăng nhập – VinaFin",
  description: "Đăng nhập vào tài khoản VinaFin của bạn.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      {children}
    </div>
  );
}
