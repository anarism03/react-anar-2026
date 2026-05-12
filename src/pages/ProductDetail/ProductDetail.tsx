import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeftOutlined,
  DeleteOutlined,
  EditOutlined,
  SaveOutlined,
  ShoppingCartOutlined,
  StarFilled,
} from "@ant-design/icons";
import { Button, Card, Input, InputNumber, Skeleton, Tag } from "antd";
import type { Product, ProductForm } from "../../types/product.type";
import ProductService from "../../services/ProductService";
import { addToCart, removeFromCart } from "../../store/cartSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  getCustomProducts,
  getDeletedProductIds,
  getProducts,
  getUpdatedProducts,
  removeProductFromStorage,
  saveCustomProducts,
  saveDeletedProductIds,
  saveUpdatedProducts,
  updateProductInStorage,
} from "../../utils/productStorage";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const productCartQuantity = useAppSelector(
    (state) =>
      state.cart.items.find((item) => item.id === Number(id))?.quantity || 0,
  );

  const [product, setProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductForm>({
    title: "",
    price: 0,
    description: "",
    category: "",
  });
  const [isEdit, setIsEdit] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const fillProductForm = useCallback((productData: Product) => {
    setProduct(productData);
    setForm({
      title: productData.title,
      price: productData.price,
      description: productData.description,
      category: productData.category,
    });
  }, []);

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;

      const savedProducts = getProducts();
      const savedProduct = savedProducts.find((item) => item.id === Number(id));

      if (savedProduct) {
        fillProductForm(savedProduct);
        return;
      }

      try {
        const response = await ProductService.getProductById(id);
        const apiProduct: Product = response.data;

        fillProductForm(apiProduct);
      } catch {
        alert("Xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.");
      }
    };

    loadProduct();
  }, [fillProductForm, id]);

  const handleEdit = () => {
    if (!product) return;

    fillProductForm(product);
    setIsEdit(true);
  };

  const handleAddToCart = () => {
    if (!product) return;

    dispatch(addToCart(product));
    setIsAdded(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 900);
  };

  const handleRemoveFromCart = () => {
    if (!product) return;

    dispatch(removeFromCart(product.id));
  };

  const handleDelete = async () => {
    if (!id) return;

    const productId = Number(id);
    const customProducts = getCustomProducts();
    const isCustomProduct = customProducts.some((item) => item.id === productId);

    if (isCustomProduct) {
      const newCustomProducts = customProducts.filter(
        (item) => item.id !== productId,
      );
      saveCustomProducts(newCustomProducts);
    } else {
      const deletedProductIds = getDeletedProductIds();

      if (!deletedProductIds.includes(productId)) {
        saveDeletedProductIds([...deletedProductIds, productId]);
      }

      try {
        await ProductService.deleteProduct(productId);
      } catch {
        alert("Silmə zamanı xəta baş verdi.");
      }
    }

    removeProductFromStorage(productId);
    navigate("/products");
  };

  const handleUpdate = async () => {
    if (!product || !id) return;

    const productId = Number(id);
    const customProducts = getCustomProducts();
    const isCustomProduct = customProducts.some((item) => item.id === productId);

    const updatedProduct: Product = {
      ...product,
      ...form,
    };

    try {
      if (isCustomProduct) {
        const newCustomProducts = customProducts.map((item) =>
          item.id === productId ? updatedProduct : item,
        );

        saveCustomProducts(newCustomProducts);
      } else {
        await ProductService.updateProduct(productId, {
          ...form,
        });

        const updatedProducts = getUpdatedProducts();
        updatedProducts[productId] = updatedProduct;

        saveUpdatedProducts(updatedProducts);
      }

      updateProductInStorage(updatedProduct);

      setProduct(updatedProduct);
      setIsEdit(false);
    } catch {
      alert("Yadda saxlama zamanı xəta baş verdi.");
    }
  };

  if (!product) {
    return (
      <Card className="!rounded-2xl !border !border-slate-200 !bg-white !shadow-sm">
        <Skeleton active avatar paragraph={{ rows: 7 }} />
      </Card>
    );
  }

  return (
    <div className="space-y-5 md:space-y-6">
      <section className="rounded-xl bg-gradient-to-r from-slate-900 via-sky-700 to-violet-700 px-4 py-5 text-white shadow-[0_24px_70px_rgba(37,99,235,0.24)] sm:rounded-2xl sm:px-7 sm:py-8 md:rounded-[34px] md:px-10 md:py-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Tag className="!mb-4 !rounded-full !border-0 !bg-white !px-4 !py-1.5 !text-sm !font-semibold !text-sky-700">
              {"Məhsul detalı"}
            </Tag>

            <h1 className="mb-3 break-words text-xl font-bold sm:text-3xl md:text-5xl">
              {isEdit ? "Məhsulu redaktə et" : product.title}
            </h1>

            <p className="m-0 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              {
                "Məhsul məlumatlarına bax, lazımsa redaktə et və ya sil."
              }
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-3 sm:flex sm:w-auto sm:flex-wrap">
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate(-1)}
              className="!min-h-11 !h-auto !w-full !whitespace-normal !rounded-2xl !border-0 !bg-white !px-5 !py-2 !font-medium !text-slate-900 sm:!w-auto"
            >
              {"Geri qayıt"}
            </Button>

            {!isEdit ? (
              <Button
                icon={<EditOutlined />}
                onClick={handleEdit}
                className="!min-h-11 !h-auto !w-full !whitespace-normal !rounded-2xl !border-0 !bg-sky-500 !px-5 !py-2 !text-white sm:!w-auto"
              >
                {"Redaktə et"}
              </Button>
            ) : (
              <Button
                icon={<SaveOutlined />}
                onClick={handleUpdate}
                className="!min-h-11 !h-auto !w-full !whitespace-normal !rounded-2xl !border-0 !bg-violet-600 !px-5 !py-2 !text-white sm:!w-auto"
              >
                Yadda saxla
              </Button>
            )}

            <Button
              danger
              icon={<DeleteOutlined />}
              onClick={handleDelete}
              className="!min-h-11 !h-auto !w-full !whitespace-normal !rounded-2xl !px-5 !py-2 sm:!w-auto"
            >
              Sil
            </Button>
          </div>
        </div>
      </section>

      <Card
        className="overflow-hidden !rounded-xl !border !border-slate-200 !bg-white !shadow-sm sm:!rounded-[28px]"
        styles={{ body: { padding: 0 } }}
      >
        <div className="grid grid-cols-1 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="flex items-center justify-center bg-slate-50 p-3 sm:p-8 md:p-12">
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="mx-auto max-h-[220px] w-full object-contain sm:max-h-[380px]"
              />
            </div>
          </div>

          <div className="p-4 sm:p-6 md:p-8 xl:p-10">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <Tag color="blue" className="rounded-full px-3 py-1">
                {"Məhsul"} #{product.id}
              </Tag>
              <Tag color="purple" className="rounded-full px-4 py-1">
                <StarFilled /> {"Premium seçimi"}
              </Tag>
            </div>

            {isEdit ? (
              <div className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <p className="m-0 text-xs font-semibold uppercase text-slate-400">
                      {"Başlıq"}
                    </p>
                    <Input
                      value={form.title}
                      onChange={(event) =>
                        setForm({ ...form, title: event.target.value })
                      }
                      placeholder={"Başlıq"}
                      size="large"
                      className="!rounded-2xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="m-0 text-xs font-semibold uppercase text-slate-400">
                      {"Qiymət"}
                    </p>
                    <InputNumber
                      value={form.price}
                      onChange={(value) =>
                        setForm({ ...form, price: Number(value || 0) })
                      }
                      placeholder={"Qiymət"}
                      size="large"
                      className="!w-full !rounded-2xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="m-0 text-xs font-semibold uppercase text-slate-400">
                    Kateqoriya
                  </p>
                  <Input
                    value={form.category}
                    onChange={(event) =>
                      setForm({ ...form, category: event.target.value })
                    }
                    placeholder="Kateqoriya"
                    size="large"
                    className="!rounded-2xl"
                  />
                </div>

                <div className="space-y-2">
                  <p className="m-0 text-xs font-semibold uppercase text-slate-400">
                    {"Açıqlama"}
                  </p>
                  <Input.TextArea
                    value={form.description}
                    onChange={(event) =>
                      setForm({ ...form, description: event.target.value })
                    }
                    rows={6}
                    placeholder={"Açıqlama"}
                    className="!rounded-2xl"
                  />
                </div>
              </div>
            ) : (
              <div>
                <h2 className="mb-3 break-words text-xl font-bold text-slate-900 sm:text-3xl">
                  {product.title}
                </h2>

                <p className="mb-6 text-sm leading-7 text-slate-500 sm:text-base">
                  {product.description}
                </p>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="mb-2 text-xs font-semibold uppercase text-slate-400">
                      {"Qiymət"}
                    </p>
                    <p className="m-0 text-2xl font-bold text-violet-700 sm:text-3xl">
                      {product.price} ₼
                    </p>

                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="mb-2 text-xs font-semibold uppercase text-slate-400">
                      Kateqoriya
                    </p>
                    <p className="m-0 break-words text-lg font-semibold text-slate-800">
                      {product.category}
                    </p>
                    <p className="m-0 mt-1 text-sm text-slate-500">
                      {product.brand || "Brend"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Button
                    type="primary"
                    icon={<ShoppingCartOutlined />}
                    onClick={handleAddToCart}
                    className={`!min-h-11 !h-auto !w-full !cursor-pointer !whitespace-normal !rounded-2xl !border-0 !px-4 !py-2 !font-semibold !text-white ${
                      isAdded
                        ? "!bg-emerald-500"
                        : "!bg-gradient-to-r !from-sky-500 !to-violet-600"
                    }`}
                  >
                    {isAdded ? "Əlavə olundu" : "Səbətə əlavə et"}
                  </Button>

                  <Button
                    danger
                    disabled={!productCartQuantity}
                    onClick={handleRemoveFromCart}
                    className="!min-h-11 !h-auto !w-full !cursor-pointer !whitespace-normal !rounded-2xl !px-4 !py-2 !font-semibold"
                  >
                    Səbətdən sil
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
