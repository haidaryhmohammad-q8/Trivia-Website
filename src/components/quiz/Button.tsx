import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` (lime) is the one main forward action on a screen. */
  variant?: "primary" | "dark";
  block?: boolean;
}

export function Button({ variant = "primary", block, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={["ql-btn", `ql-btn--${variant}`, block && "ql-btn--block", className].filter(Boolean).join(" ")}
      {...rest}
    />
  );
}
