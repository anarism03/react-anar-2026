import { HomeOutlined, ReloadOutlined } from "@ant-design/icons";
import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[calc(100dvh-180px)] items-center justify-center px-3 py-8">
      <Result
        status="404"
        title="Səhifə tapılmadı"
        subTitle="Bu link mövcud deyil. Ana səhifəyə qayıda və ya səhifəni yeniləyə bilərsiniz."
        extra={
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              icon={<ReloadOutlined />}
              onClick={() => window.location.reload()}
            >
              Yenilə
            </Button>
            <Button
              type="primary"
              icon={<HomeOutlined />}
              onClick={() => navigate("/")}
            >
              Ana səhifə
            </Button>
          </div>
        }
      />
    </div>
  );
}
