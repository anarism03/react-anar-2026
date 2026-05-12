import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import {
  DeleteOutlined,
  HomeOutlined,
  LogoutOutlined,
  MinusOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PlusOutlined,
  ShoppingCartOutlined,
  ShoppingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Badge,
  Button,
  Drawer,
  Empty,
  Layout as AntLayout,
  Menu,
  Tooltip,
} from "antd";
import { useNavigate } from "react-router-dom";
import {
  clearCart,
  decreaseCartItem,
  incrementCartItem,
  removeFromCart,
} from "../store/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { RootState } from "../store/store";

const { Header, Sider, Content } = AntLayout;

const SIDEBAR_WIDTH = 250;
const COLLAPSED_WIDTH = 80;
const DESKTOP_HEADER_HEIGHT = 76;
const MOBILE_HEADER_HEIGHT = 64;
const MOBILE_QUERY = "(max-width: 1023px)";

const formatPrice = (price: number) => price.toFixed(2);

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    return window.matchMedia(MOBILE_QUERY).matches;
  });

  const isCollapsed = isMobile ? !mobileMenuOpen : collapsed;
  const collapsedSidebarWidth = isMobile ? 0 : COLLAPSED_WIDTH;
  const sidebarWidth = isCollapsed ? collapsedSidebarWidth : SIDEBAR_WIDTH;
  const headerHeight = isMobile ? MOBILE_HEADER_HEIGHT : DESKTOP_HEADER_HEIGHT;
  const pageLeft = isMobile ? 0 : sidebarWidth;

  const cartCount = useAppSelector(
    (state: RootState) => state.cart.items.length,
  );

  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);

    const handleResize = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);

      if (!event.matches) {
        setMobileMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  useEffect(() => {
    if (!isCartOpen && (!isMobile || !mobileMenuOpen)) return;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = oldOverflow;
    };
  }, [isCartOpen, isMobile, mobileMenuOpen]);

  const goToPage = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const toggleSidebar = () => {
    if (isMobile) {
      setMobileMenuOpen(!mobileMenuOpen);
      return;
    }

    setCollapsed(!collapsed);
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("products");
    navigate(0);
  };

  return (
    <AntLayout style={{ minHeight: "100vh" }}>
      {isMobile && mobileMenuOpen && (
        <button
          type="button"
          aria-label="Menyunu bagla"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-[1090] border-0 bg-black/25 p-0"
        />
      )}

      <Sider
        trigger={null}
        collapsible
        collapsed={isCollapsed}
        collapsedWidth={collapsedSidebarWidth}
        width={SIDEBAR_WIDTH}
        className="premium-sidebar !overflow-hidden !border-r !border-slate-200 !shadow-[10px_0_35px_rgba(37,99,235,0.10)]"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          height: "100vh",
          zIndex: isMobile ? 1100 : 1001,
          transition: "width 0.2s ease",
          background:
            "linear-gradient(180deg, #eff6ff 0%, #f5f3ff 55%, #e0e7ff 100%)",
        }}
      >
        <div className="flex h-full flex-col px-3 py-4">
          <div
            className={`mb-5 flex rounded-2xl border border-sky-100 bg-white py-3 shadow-sm ${
              isCollapsed
                ? "items-center justify-center px-0"
                : "items-center gap-3 px-3"
            }`}
          >
            <Avatar
              size={isCollapsed ? 42 : 44}
              className="!flex !shrink-0 !items-center !justify-center !bg-gradient-to-br !from-sky-500 !to-violet-600"
            >
              <UserOutlined />
            </Avatar>

            {!isCollapsed && (
              <p className="m-0 truncate text-sm font-semibold text-slate-900">
                Admin Panel
              </p>
            )}
          </div>

          <Menu
            theme="light"
            mode="inline"
            className="premium-side-menu !mt-2 !border-none !bg-transparent"
            items={[
              {
                key: "home",
                title: "Ana səhifə",
                icon: <HomeOutlined className="!text-sky-700" />,
                label: (
                  <span className="font-medium text-slate-800">Ana səhifə</span>
                ),
                onClick: () => goToPage("/"),
              },
              {
                key: "products",
                title: "Məhsullar",
                icon: <ShoppingOutlined className="!text-sky-700" />,
                label: (
                  <span className="font-medium text-slate-800">Məhsullar</span>
                ),
                onClick: () => goToPage("/products"),
              },
            ]}
            style={{ background: "transparent" }}
          />

          <div className="mt-auto pt-4">
            {isCollapsed ? (
              <div className="flex items-center justify-center">
                <Tooltip title="Cixis et" placement="right">
                  <Button
                    type="primary"
                    shape="circle"
                    icon={<LogoutOutlined />}
                    onClick={handleLogout}
                    className="!flex !h-11 !w-11 !items-center !justify-center !border-0 !bg-gradient-to-r !from-violet-600 !to-sky-500 !text-white"
                  />
                </Tooltip>
              </div>
            ) : (
              <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
                <Button
                  type="primary"
                  icon={<LogoutOutlined />}
                  onClick={handleLogout}
                  className="!h-11 !w-full !rounded-2xl !border-0 !bg-gradient-to-r !from-violet-600 !to-sky-500 !text-white"
                >
                  Çıxış et
                </Button>
              </div>
            )}
          </div>
        </div>
      </Sider>

      <AntLayout
        style={{
          marginLeft: pageLeft,
          minWidth: 0,
          transition: "all 0.2s ease",
        }}
      >
        <Header
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            left: pageLeft,
            zIndex: 1000,
            height: headerHeight,
            padding: isMobile ? "0 12px" : "0 18px",
            lineHeight: `${headerHeight}px`,
            display: "flex",
            alignItems: "center",
            background: "#ffffff",
            borderBottom: "1px solid #e2e8f0",
            boxShadow: "0 10px 28px rgba(15, 23, 42, 0.08)",
            transition: "all 0.2s ease",
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <Button
              type="text"
              icon={
                isMobile ? (
                  mobileMenuOpen ? (
                    <MenuFoldOutlined />
                  ) : (
                    <MenuUnfoldOutlined />
                  )
                ) : collapsed ? (
                  <MenuUnfoldOutlined />
                ) : (
                  <MenuFoldOutlined />
                )
              }
              onClick={toggleSidebar}
              className="!flex !h-11 !w-11 !items-center !justify-center !rounded-2xl !bg-slate-100 hover:!bg-slate-200"
              style={{ fontSize: 18 }}
            />
          </div>
        </Header>

        <Content
          style={{
            marginTop: headerHeight + (isMobile ? 16 : 40),
            padding: isMobile ? "0 12px 18px" : "0 24px 32px",
            minHeight: 640,
            background: "transparent",
          }}
        >
          <div className="rounded-xl border border-white bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.07)] sm:rounded-2xl sm:p-5 md:rounded-[28px] md:p-7">
            {children}
          </div>
        </Content>
      </AntLayout>

      <div className="fixed bottom-6 right-6 z-[1400]">
        <Badge count={cartCount} size="small">
          <Button
            type="primary"
            shape="circle"
            icon={<ShoppingCartOutlined />}
            onClick={() => setIsCartOpen(true)}
            className="!flex !h-14 !w-14 !items-center !justify-center !border-0 !bg-gradient-to-r !from-sky-500 !to-violet-600 !text-xl !shadow-[0_18px_34px_rgba(37,99,235,0.35)]"
          />
        </Badge>
      </div>

      <Drawer
        title={
          <div>
            <h2 className="m-0 text-lg font-bold text-slate-900">Səbət</h2>
            <p className="m-0 mt-1 text-sm text-slate-500">
              {cartCount} Məhsul
            </p>
          </div>
        }
        placement="right"
        open={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        size={isMobile ? "100%" : 640}
        zIndex={1500}
        className="cart-drawer"
        styles={{
          body: { padding: 0 },
          footer: { padding: 20 },
        }}
        footer={
          <div>
            <div className="mb-3 flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-3 text-white">
              <span className="text-sm font-semibold">Toplam</span>
              <span className="text-lg font-bold">
                {formatPrice(cartTotal)} ₼
              </span>
            </div>

            <Button
              danger
              block
              disabled={!cartItems.length}
              onClick={() => dispatch(clearCart())}
              className="!h-11 !rounded-2xl"
            >
              Səbəti təmizlə
            </Button>
          </div>
        }
      >
        <div className="h-full overflow-y-auto px-5 py-4">
          {cartItems.length ? (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[72px_1fr] gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-[72px] w-[72px] rounded-xl bg-white object-contain p-2"
                  />

                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="m-0 line-clamp-2 text-sm font-semibold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="m-0 mt-1 text-sm font-medium text-violet-700">
                          {item.quantity} x {item.price} ={" "}
                          {formatPrice(item.quantity * item.price)} ₼
                        </p>
                      </div>

                      <Button
                        danger
                        size="small"
                        shape="circle"
                        icon={<DeleteOutlined />}
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="!shrink-0"
                      />
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        size="small"
                        shape="circle"
                        icon={<MinusOutlined />}
                        onClick={() => dispatch(decreaseCartItem(item.id))}
                      />
                      <span className="min-w-8 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <Button
                        size="small"
                        shape="circle"
                        icon={<PlusOutlined />}
                        onClick={() => dispatch(incrementCartItem(item.id))}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-full items-center justify-center">
              <Empty description="Səbət boşdur" />
            </div>
          )}
        </div>
      </Drawer>
    </AntLayout>
  );
}
