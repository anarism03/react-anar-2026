import { ShoppingCartOutlined, StarFilled } from "@ant-design/icons";
import { Button, Card, Rate, Tag } from "antd";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../types/product.type";
import { addToCart } from "../store/cartSlice";
import { useAppDispatch } from "../store/hooks";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setIsAdded(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 900);
  };

  return (
    <Card
      className="group flex h-full flex-col overflow-hidden !rounded-xl !border !border-white/70 !bg-white !shadow-[0_16px_38px_rgba(15,23,42,0.08)] sm:!rounded-[24px] lg:!rounded-[28px]"
      cover={
        <div className="relative h-52 overflow-hidden bg-slate-50 p-3 sm:h-60 sm:p-5">
          <div className="absolute left-3 top-3 z-10 flex max-w-[calc(100%-24px)] flex-wrap gap-2 sm:left-4 sm:top-4">
            <Tag color="blue" className="rounded-full px-3 py-1">
              #{product.id}
            </Tag>
            <Tag color="gold" className="rounded-full px-3 py-1">
              <StarFilled /> Top
            </Tag>
          </div>

          <img
            src={product.thumbnail}
            alt={product.title}
            className="mx-auto h-full w-full object-contain pt-10 transition duration-300 group-hover:scale-105"
          />
        </div>
      }
      styles={{
        body: {
          display: "flex",
          flex: 1,
          flexDirection: "column",
          padding: 16,
        },
      }}
    >
      <div className="mb-3 flex min-h-[92px] flex-col gap-2">
        <h3 className="m-0 line-clamp-3 min-h-[66px] text-base font-semibold text-slate-800 sm:text-lg">
          {product.title}
        </h3>
        <Tag
          color="purple"
          className="m-0 w-fit max-w-full truncate rounded-full px-3 py-1 text-[10px] font-semibold"
        >
          {product.category?.toUpperCase()}
        </Tag>
      </div>

      <p className="mb-4 line-clamp-3 min-h-[72px] text-sm leading-6 text-slate-500">
        {product.description || "Mehsullarimizla tanis olun."}
      </p>

      <div className="mb-4 flex min-h-12 flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <Rate
          disabled
          allowHalf
          defaultValue={product.rating || 5}
          className="text-[14px]"
        />
        <span className="truncate text-sm text-slate-400">
          {product.brand || "Brend"}
        </span>
      </div>

      <div className="mt-auto mb-4 flex min-h-[72px] flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="m-0 text-xs uppercase text-slate-400">Qiymet</p>
          <p className="m-0 text-xl font-bold text-violet-700 sm:text-2xl">
            {product.price} AZN
          </p>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="w-full cursor-pointer rounded-2xl bg-gradient-to-r from-sky-500 to-violet-600 px-4 py-2 text-center text-sm font-medium !text-white hover:!text-white sm:w-auto"
          style={{ color: "#ffffff" }}
        >
          Bax
        </Link>
      </div>

      <Button
        type="primary"
        icon={<ShoppingCartOutlined />}
        onClick={handleAddToCart}
        className={`!min-h-11 !h-auto !w-full !cursor-pointer !whitespace-normal !rounded-2xl !border-0 !px-3 !py-2 !font-semibold ${
          isAdded
            ? "!bg-emerald-500"
            : "!bg-gradient-to-r !from-sky-500 !to-violet-600"
        }`}
      >
        {isAdded ? "Əlavə olundu" : "Səbətə əlavə et"}
      </Button>
    </Card>
  );
}
