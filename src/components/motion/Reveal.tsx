import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number; // dalam milidetik
  className?: string;
};

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <div
      className={`animate-liquid-in motion-reduce:animate-none ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}