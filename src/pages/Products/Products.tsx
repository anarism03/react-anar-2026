import { useCallback, useEffect, useState } from "react";
import { PlusOutlined } from "@ant-design/icons";
import {
  Alert,
  Button,
  Empty,
  Input,
  InputNumber,
  Skeleton,
  Tag,
} from "antd";
import type {
  Product,
  ProductErrors,
  ProductForm,
} from "../../types/product.type";
import ProductService from "../../services/ProductService";
import AppModal from "../../components/AppModal";
import ProductCard from "../../components/ProductCard";
import {
  addProductToList,
  setProducts,
  setProductsError,
  setProductsLoading,
} from "../../store/productsSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  getCustomProducts,
  mergeProducts,
  saveCustomProducts,
} from "../../utils/productStorage";

const ITEMS_PER_PAGE = 8;

const emptyForm: ProductForm = {
  title: "",
  price: 0,
  description: "",
  category: "",
};

const emptyErrors: ProductErrors = {
  title: "",
  price: "",
  description: "",
  category: "",
};

export default function ProductPage() {
  const dispatch = useAppDispatch();
  const { items: products, loading, error } = useAppSelector(
    (state) => state.products,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [errors, setErrors] = useState<ProductErrors>(emptyErrors);

  const loadProducts = useCallback(async () => {
    dispatch(setProductsLoading(true));
    dispatch(setProductsError(""));

    try {
      const response = await ProductService.getAllProducts();
      const apiProducts: Product[] = response.data.products || [];
      const allProducts = mergeProducts(apiProducts);

      dispatch(setProducts(allProducts));
    } catch {
      dispatch(
        setProductsError(
          "Products could not be loaded. Please try again later.",
        ),
      );
    } finally {
      dispatch(setProductsLoading(false));
    }
  }, [dispatch]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const openModal = () => {
    setForm({ ...emptyForm });
    setErrors({ ...emptyErrors });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const validateForm = () => {
    const newErrors = { ...emptyErrors };

    if (!form.title.trim()) {
      newErrors.title = "Bu hissə doldurulmalıdır";
    }

    if (!form.price || form.price <= 0) {
      newErrors.price = "Qiymət düzgün daxil edilməlidir";
    }

    if (!form.category.trim()) {
      newErrors.category = "Bu hissə doldurulmalıdır";
    }

    if (!form.description.trim()) {
      newErrors.description = "Bu hissə doldurulmalıdır";
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  const handleCreate = async () => {
    if (!validateForm()) return;

    try {
      const response = await ProductService.addProduct(form);

      const newProduct: Product = {
        ...response.data,
        id: Date.now(),
        title: form.title,
        price: form.price,
        description: form.description,
        category: form.category,
        thumbnail:
          "https://dummyjson.com/image/400x300/cccccc/000000?text=New+Product",
        brand: "Xüsusi",
        rating: 5,
        stock: 10,
        discountPercentage: 0,
        images: [],
      };

      const customProducts = getCustomProducts();
      const newCustomProducts = [newProduct, ...customProducts];

      saveCustomProducts(newCustomProducts);

      dispatch(addProductToList(newProduct));
      setForm({ ...emptyForm });
      setIsModalOpen(false);
    } catch {
      alert("Product could not be created. Please try again later.");
    }
  };

  return (
    <div className="space-y-5 md:space-y-8">
      <section className="rounded-xl bg-gradient-to-r from-slate-900 via-sky-700 to-violet-700 px-4 py-5 text-white shadow-[0_24px_70px_rgba(37,99,235,0.24)] sm:rounded-2xl sm:px-7 sm:py-8 md:rounded-[34px] md:px-10 md:py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Tag className="!mb-4 !rounded-full !border-0 !bg-white !px-4 !py-1.5 !text-sm !font-semibold !text-sky-700">
              Məhsullar
            </Tag>
            <h1 className="mb-2 text-2xl font-bold sm:text-3xl md:text-5xl">
              Bütün məhsullarımızı kəşf edin
            </h1>
           
          </div>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={openModal}
            className="!min-h-12 !h-auto !w-full !whitespace-normal !rounded-2xl !border-0 !bg-white !px-6 !py-2 !font-semibold !text-slate-900 sm:!w-auto"
          >
            Yeni məhsul əlavə et
          </Button>
        </div>
      </section>

      {error && <Alert type="error" showIcon message={error} />}

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <Skeleton active paragraph={{ rows: 5 }} />
            </div>
          ))}
        </div>
      ) : products.length ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 2xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white/85 py-12 shadow-sm">
          <Empty description="Məhsul tapılmadı" />
        </div>
      )}

      <AppModal
        open={isModalOpen}
        onCancel={closeModal}
        onOk={handleCreate}
        okText="Yarat"
        cancelText="Bağla"
        title="Yeni məhsul əlavə et"
        subtitle="Məhsul yarat"
        icon={<PlusOutlined />}
      >
        <div className="flex flex-col gap-5 pt-3">
          <div>
            {errors.title && (
              <p className="mb-2 text-sm font-semibold text-red-600">
                {errors.title}
              </p>
            )}

            <Input
              size="large"
              placeholder="Başlıq"
              value={form.title}
              status={errors.title ? "error" : ""}
              onChange={(event) => {
                setForm({ ...form, title: event.target.value });
                setErrors({ ...errors, title: "" });
              }}
              className="!rounded-2xl"
            />
          </div>

          <div>
            {errors.price && (
              <p className="mb-2 text-sm font-semibold text-red-600">
                {errors.price}
              </p>
            )}

            <InputNumber
              size="large"
              placeholder="Qiymət"
              value={form.price}
              status={errors.price ? "error" : ""}
              onChange={(value) => {
                setForm({ ...form, price: Number(value || 0) });
                setErrors({ ...errors, price: "" });
              }}
              className="!w-full !rounded-2xl"
            />
          </div>

          <div>
            {errors.category && (
              <p className="mb-2 text-sm font-semibold text-red-600">
                {errors.category}
              </p>
            )}

            <Input
              size="large"
              placeholder="Kateqoriya"
              value={form.category}
              status={errors.category ? "error" : ""}
              onChange={(event) => {
                setForm({ ...form, category: event.target.value });
                setErrors({ ...errors, category: "" });
              }}
              className="!rounded-2xl"
            />
          </div>

          <div>
            {errors.description && (
              <p className="mb-2 text-sm font-semibold text-red-600">
                {errors.description}
              </p>
            )}

            <Input.TextArea
              rows={4}
              placeholder="Açıqlama"
              value={form.description}
              status={errors.description ? "error" : ""}
              onChange={(event) => {
                setForm({ ...form, description: event.target.value });
                setErrors({ ...errors, description: "" });
              }}
              className="!rounded-2xl"
            />
          </div>
        </div>
      </AppModal>
    </div>
  );
}
