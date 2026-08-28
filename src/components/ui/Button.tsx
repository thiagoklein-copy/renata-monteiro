import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "accent" | "ghost" | "light" | "whatsapp";

const variants: Record<Variant, string> = {
  primary:
    "bg-espresso text-cream hover:bg-espresso-soft border border-transparent",
  accent:
    "bg-terracotta text-cream hover:bg-terracotta-hover border border-transparent",
  ghost:
    "bg-transparent text-charcoal border border-terracotta/40 hover:border-terracotta hover:bg-terracotta/10",
  light:
    "bg-cream text-espresso hover:bg-beige border border-transparent",
  whatsapp:
    "bg-whatsapp text-white hover:brightness-95 border border-transparent",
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
