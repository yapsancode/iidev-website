"use client";

import {
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import type { Locale } from "@/lib/locale";
import type { BookingModalProps } from "./BookingModal";

interface BookingButtonProps {
  className?: string;
  children: ReactNode;
  service?: string;
  locale?: Locale;
}

export function BookingButton({
  className,
  children,
  service,
  locale = "ms",
}: BookingButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [Modal, setModal] = useState<ComponentType<BookingModalProps> | null>(null);

  const handleOpen = async () => {
    setIsModalOpen(true);
    if (Modal) return;
    const bookingModule = await import("./BookingModal");
    setModal(() => bookingModule.BookingModal);
  };

  return (
    <>
      <button onClick={handleOpen} className={className}>
        {children}
      </button>
      {Modal && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          service={service}
          locale={locale}
        />
      )}
    </>
  );
}
