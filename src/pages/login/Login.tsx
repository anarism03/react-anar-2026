import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Button, Card, Input, message } from "antd";
import { useState } from "react";

const EMAIL = "anar@gmail.com";
const PASSWORD = "anar123";
const ACCESS_TOKEN = "access-76huwfdhbew84389092urhfhewb32o1i";
const REFRESH_TOKEN = "refresh-76huwfdhbfsdjq278tfeocihlndsvbi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const fillDemoCredentials = () => {
    setEmail(EMAIL);
    setPassword(PASSWORD);
  };

  const handleLogin = () => {
    const userEmail = email.trim().toLowerCase();
    const userPassword = password.trim();

    if (!userEmail || !userPassword) {
      message.error("Email və parol boş ola bilməz");
      return;
    }

    if (userEmail !== EMAIL || userPassword !== PASSWORD) {
      message.error("Email və ya parol yanlışdır");
      return;
    }

    localStorage.setItem("accessToken", ACCESS_TOKEN);
    localStorage.setItem("refreshToken", REFRESH_TOKEN);
    localStorage.setItem("userEmail", userEmail);

    message.success("Giriş uğurlu oldu");

    setTimeout(() => {
      window.location.href = "/";
    }, 800);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-100 via-white to-violet-100 px-4 py-8">
      <Card className="w-full max-w-[420px] !rounded-[28px] !border !border-white !bg-white !p-2 !shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-500 to-violet-600 text-2xl font-bold text-white">
            <LockOutlined />
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-sky-600">
            {"Xoş gəldin"}
          </p>

          <h1 className="m-0 text-3xl font-bold text-slate-900">
            {"Giriş səhifəsi"}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {"Hesabına daxil olmaq üçün məlumatları yaz."}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Input
            size="large"
            prefix={<MailOutlined className="text-slate-400" />}
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="!h-12 !rounded-2xl"
          />

          <Input.Password
            size="large"
            prefix={<LockOutlined className="text-slate-400" />}
            placeholder="Parol"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            onPressEnter={handleLogin}
            className="!h-12 !rounded-2xl"
          />

          <Button
            type="primary"
            onClick={handleLogin}
            className="!h-12 !w-full !rounded-2xl !border-0 !bg-gradient-to-r !from-sky-500 !to-violet-600 !font-semibold"
          >
            {"Giriş et"}
          </Button>

          <Button
            onClick={fillDemoCredentials}
            className="!h-12 !w-full !rounded-2xl !font-semibold"
          >
            Demo giriş məlumatlarını doldur
          </Button>
        </div>
      </Card>
    </div>
  );
}
