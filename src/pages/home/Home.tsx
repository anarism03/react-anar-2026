import { Button, Card, Tag } from "antd";
import {
  AppstoreOutlined,
  EditOutlined,
  PlusOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="space-y-5 md:space-y-8">
      <section className="rounded-xl bg-gradient-to-r from-sky-600 to-violet-600 px-4 py-6 text-white shadow-[0_20px_50px_rgba(37,99,235,0.22)] sm:rounded-2xl sm:px-7 md:rounded-[30px] md:px-10 md:py-10">
        <Tag className="!mb-4 !rounded-full !border-0 !bg-white !px-4 !py-1 !font-semibold !text-sky-700">
          {"Ana səhifə"}
        </Tag>

        <h1 className="mb-3 text-2xl font-bold sm:text-3xl md:text-5xl">
          {"Ana səhifə"}
        </h1>

        <p className="mb-6 max-w-2xl text-sm leading-7 text-white/90 sm:text-base md:text-lg">
          {
            "Bu paneldən məhsullar səhifəsinə keçə, məhsulları görə, yeni məhsul əlavə edə və detail səhifəsində dəyişiklik edə bilərsiniz."
          }
        </p>

        <Button
          type="primary"
          size="large"
          icon={<ShoppingOutlined />}
          onClick={() => navigate("/products")}
          className="!min-h-12 !h-auto !w-full !whitespace-normal !rounded-2xl !border-0 !bg-white !px-6 !py-2 !font-semibold !text-sky-700 sm:!w-auto"
        >
          {"Məhsullara keç"}
        </Button>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="!rounded-2xl !border !border-slate-200 !shadow-sm">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-lg text-sky-700">
            <AppstoreOutlined />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-slate-900">
            {"Məhsullara bax"}
          </h3>
        </Card>

        <Card className="!rounded-2xl !border !border-slate-200 !shadow-sm">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-lg text-violet-700">
            <PlusOutlined />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-slate-900">
            {"Yeni məhsul əlavə et"}
          </h3>
        </Card>

        <Card className="!rounded-2xl !border !border-slate-200 !shadow-sm">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-lg text-emerald-700">
            <EditOutlined />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-slate-900">
            {"Dəyişiklik et"}
          </h3>
        </Card>
      </div>
    </div>
  );
}
