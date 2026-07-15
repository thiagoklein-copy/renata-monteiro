import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "accent" | "ghost" | "light" | "whatsapp";

const variants: Record<Variant, string> = {
  primary:
    "bg-[#3B241D] text-[#F7F1E8] hover:bg-[#4A3229] border border-transparent",
  accent:
    "bg-[#C4785A] text-[#F7F1E8] hover:bg-[#B4684A] border border-transparent",
  ghost:
    "bg-transparent text-[#2B221D] border border-[#C4785A]/40 hover:border-[#C4785A] hover:bg-[#C4785A]/10",
  light:
    "bg-[#F7F1E8] text-[#3B241D] hover:bg-[#EFE6D8] border border-transparent",
  whatsapp:
    "bg-[#25D366] text-white hover:brightness-95 border border-transparent",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    className = "",
    ...rest
  } = props;

  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300",
    "focus-ring disabled:opacity-60 disabled:pointer-events-none",
    variants[variant],
    className,
  ].join(" ");

  if ("href" in props && props.href) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
