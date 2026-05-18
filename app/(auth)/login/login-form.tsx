"use client";

import { useActionState } from "react";
import { login } from "@/app/(auth)/actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShinyButton } from "@/components/magicui/shiny-button";
import { GlassIconButton } from "@/components/magicui/glass-icon-button";
import { AuroraText } from "@/components/magicui/aurora-text";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      return await login(formData);
    },
    null
  );

  return (
    <Card className="relative w-[400px] overflow-hidden bg-transparent backdrop-blur-xl">
      <CardHeader className="flex flex-col items-center gap-2 pt-8">
        <div className="relative p-8 bg-slate-900 rounded-[3rem] shadow-2xl flex items-center justify-center mb-4">
          <GlassIconButton color="#ff00ff" />
        </div>
        <CardTitle className="text-3xl font-bold text-foreground">
          <AuroraText>Đăng Nhập</AuroraText>
        </CardTitle>
        <CardDescription className="text-md text-center text-foreground">
          Nhập thông tin đăng nhập để truy cập tài khoản.
        </CardDescription>
      </CardHeader>

      <form action={formAction}>
        <CardContent>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label className="text-foreground" htmlFor="email">
                Email
              </Label>
              <Input
                className="text-foreground placeholder:text-foreground/50"
                id="email"
                type="email"
                name="email"
                placeholder="Nhập email để đăng nhập"
                required
                autoComplete="email"
                disabled={isPending}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label className="text-foreground" htmlFor="password">
                Mật khẩu
              </Label>
              <Input
                className="text-foreground placeholder:text-foreground/50"
                id="password"
                type="password"
                name="password"
                placeholder="Nhập mật khẩu"
                required
                autoComplete="current-password"
                disabled={isPending}
              />
            </div>
            {state?.error && (
              <p className="text-sm text-destructive text-center">
                {state.error}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col bg-transparent">
          <div className="mb-4 w-full">
            <ShinyButton className="w-full bg-transparent" disabled={isPending}>
              <AuroraText>{isPending ? "Đang xử lý..." : "Đăng Nhập"}</AuroraText>
            </ShinyButton>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}
