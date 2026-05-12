import type { Product } from "../types/product.type";

export type UpdatedProducts = Record<number, Partial<Product>>;

export const getProducts = (): Product[] => {
  return JSON.parse(localStorage.getItem("products") || "[]");
};

export const saveProducts = (products: Product[]) => {
  localStorage.setItem("products", JSON.stringify(products));
};

export const getCustomProducts = (): Product[] => {
  return JSON.parse(localStorage.getItem("customProducts") || "[]");
};

export const saveCustomProducts = (products: Product[]) => {
  localStorage.setItem("customProducts", JSON.stringify(products));
};

export const getUpdatedProducts = (): UpdatedProducts => {
  return JSON.parse(localStorage.getItem("updatedProducts") || "{}");
};

export const saveUpdatedProducts = (products: UpdatedProducts) => {
  localStorage.setItem("updatedProducts", JSON.stringify(products));
};

export const getDeletedProductIds = (): number[] => {
  return JSON.parse(localStorage.getItem("deletedProductIds") || "[]");
};

export const saveDeletedProductIds = (ids: number[]) => {
  localStorage.setItem("deletedProductIds", JSON.stringify(ids));
};

export const mergeProducts = (apiProducts: Product[]) => {
  const customProducts = getCustomProducts();
  const updatedProducts = getUpdatedProducts();
  const deletedProductIds = getDeletedProductIds();

  const activeApiProducts = apiProducts
    .filter((product) => !deletedProductIds.includes(product.id))
    .map((product) =>
      updatedProducts[product.id]
        ? { ...product, ...updatedProducts[product.id] }
        : product,
    );

  return [...customProducts, ...activeApiProducts];
};

export const updateProductInStorage = (product: Product) => {
  const products = getProducts();
  const productExists = products.some((item) => item.id === product.id);

  if (productExists) {
    const updatedProducts = products.map((item) =>
      item.id === product.id ? product : item,
    );

    saveProducts(updatedProducts);
    return;
  }

  saveProducts([product, ...products]);
};

export const removeProductFromStorage = (productId: number) => {
  const products = getProducts();
  const filteredProducts = products.filter((item) => item.id !== productId);

  saveProducts(filteredProducts);
};
