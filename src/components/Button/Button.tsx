import styles from "./Button.module.css";
import { type ComponentProps } from "react";

type variantsKeys = "primary" | "secondary" | "ghost" | "danger";

const variants: Record<variantsKeys, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  ghost: styles.ghost,
  danger: styles.danger,
};

type sizeKeys = "sm" | "md" | "lg";

const sizes: Record<sizeKeys, string> = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
};

type shapeKeys = "default" | "square";

const shapes: Record<shapeKeys, string> = {
  default: "",
  square: styles.squareShape,
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: variantsKeys;
  size?: sizeKeys;
  shape?: shapeKeys;
  loading?: boolean;
  loadingText?: string;
};

function Button({
  variant = "primary",
  size = "md",
  shape = "default",
  loading = false,
  className,
  disabled,
  loadingText = "Loading...",
  children,
  type = "button",
  ...buttonProps
}: ButtonProps) {
  return (
    <button
      {...buttonProps}
      className={`${styles.button} ${className ?? ""} ${variants[variant]} ${sizes[size]} ${shapes[shape]}`}
      disabled={loading || disabled}
      aria-busy={loading}
      type={type}
    >
      {loading ? (
        <>
          <span className={styles.loadingSpinner} aria-hidden></span>
          {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
