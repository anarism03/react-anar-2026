import type { ReactNode } from "react";
import { Modal } from "antd";

type AppModalProps = {
  open: boolean;
  title: string;
  subtitle?: string;
  okText?: string;
  cancelText?: string;
  icon?: ReactNode;
  children: ReactNode;
  onOk: () => void;
  onCancel: () => void;
};

export default function AppModal({
  open,
  title,
  subtitle,
  okText = "Yadda saxla",
  cancelText = "Ba\u011fla",
  icon,
  children,
  onOk,
  onCancel,
}: AppModalProps) {
  return (
    <Modal
      centered
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      okText={okText}
      cancelText={cancelText}
      className="app-modal"
      title={
        <div className="flex min-w-0 items-center gap-3 pb-1">
          {icon && (
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-violet-600 text-white">
              {icon}
            </div>
          )}

          <div className="min-w-0">
            {subtitle && (
              <p className="m-0 text-xs font-semibold uppercase text-sky-600">
                {subtitle}
              </p>
            )}
            <span className="block truncate text-lg font-semibold text-slate-900">
              {title}
            </span>
          </div>
        </div>
      }
    >
      {children}
    </Modal>
  );
}
