import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` (midnight) is the one main action on a screen; `secondary` and `ghost` support it. */
  variant?: "primary" | "secondary" | "ghost";
  block?: boolean;
}

export function Button({ variant = "primary", block, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={["sm-btn", `sm-btn--${variant}`, block && "sm-btn--block", className].filter(Boolean).join(" ")}
      {...rest}
    />
  );
}
