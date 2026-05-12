import axiosInstance from "./axiosInstance";
import type { ProductForm } from "../types/product.type";

const ProductService = {
  getAllProducts: () => axiosInstance.get("/products"),

  getProductById: (id: string | number) => axiosInstance.get(`/products/${id}`),

  addProduct: (data: ProductForm) => axiosInstance.post("/products/add", data),

  updateProduct: (id: string | number, data: ProductForm) =>
    axiosInstance.put(`/products/${id}`, data),

  deleteProduct: (id: string | number) =>
    axiosInstance.delete(`/products/${id}`),
};

export default ProductService;
