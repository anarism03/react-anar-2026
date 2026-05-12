import Home from "../../pages/home/Home";
import ProductDetail from "../../pages/ProductDetail/ProductDetail";
import Products from "../../pages/Products/Products";

export const privateRoutes = [
  { key: "/", path: "/", element: <Home /> },
  { key: "/products", path: "/products", element: <Products /> },
  { key: "/product/:id", path: "/product/:id", element: <ProductDetail /> },
];
