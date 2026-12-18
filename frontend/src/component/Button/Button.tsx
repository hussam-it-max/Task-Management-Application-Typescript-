import type { ComponentPropsWithoutRef } from "react";
import { Link, type LinkProps } from "react-router";
import styles from "./Button.module.css";

type Variant = "primary" | "outline" | "mono" | "dark" | "outlineDark";
type Size = "normal" | "large";
type StyleProps = {
  variant?: Variant;
  size?: Size;
};

function buttonClassName({ variant = "primary", size = "normal" }: StyleProps, extra?: string): string {
  return [styles.button, styles[variant], size === "large" ? styles.large : undefined, extra]
    .filter(Boolean)
    .join(" ");
}

// A real <button>: for actions (submit a form, move a task, log out)
type ButtonProps = StyleProps & ComponentPropsWithoutRef<"button">;

export function Button({ variant, size, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={buttonClassName({ variant, size }, className)} {...rest} />;
}

// A link that LOOKS like a button: for navigation (go to /register)
type ButtonLinkProps = StyleProps & LinkProps;

export function ButtonLink({ variant, size, className, ...rest }: ButtonLinkProps) {
  return <Link className={buttonClassName({ variant, size }, className)} {...rest} />;
}