import type { ElementType } from "react";

type SlideTextProps = {
  children: string;
  delay?: number;
  as?: ElementType;
  className?: string;
};

export function SlideText({
  children,
  delay = 0,
  as: Tag = "span",
  className = "",
}: SlideTextProps) {
  return (
    // Kotak luar menyembunyikan teks yang masih di bawah garis
    <Tag className={`block overflow-hidden pb-[0.12em] ${className}`}>
      <span
        className="block animate-slide-up motion-reduce:animate-none"
        style={{ animationDelay: `${delay}ms` }}
      >
        {children}
      </span>
    </Tag>
  );
}