import { HomeOutlined, ReloadOutlined } from "@ant-design/icons";
import { Button, Result } from "antd";
import { Component, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  private goHome = () => {
    window.location.href = "/";
  };

  private reloadPage = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
          <Result
            status="500"
            title="Nəsə xəta baş verdi"
            subTitle="Səhifəni yeniləyə və ya ana səhifəyə qayıda bilərsiniz."
            extra={
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Button icon={<ReloadOutlined />} onClick={this.reloadPage}>
                  Yenilə
                </Button>
                <Button
                  type="primary"
                  icon={<HomeOutlined />}
                  onClick={this.goHome}
                >
                  Ana səhifə
                </Button>
              </div>
            }
          />
        </div>
      );
    }

    return this.props.children;
  }
}
