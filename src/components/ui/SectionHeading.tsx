import { type ReactNode } from "react";

type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      <p
        className={`mb-3 text-xs font-medium uppercase tracking-[0.18em] ${
          light ? "text-[#D4A080]" : "text-[#C4785A]"
        }`}
      >
        {label}
      </p>
      <h2
        className={`font-serif text-3xl leading-tight tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem] ${
          light ? "text-[#F7F1E8]" : "text-[#2B221D]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-[#F7F1E8]/75" : "text-[#6B5C52]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function ItalicAccent({ children }: { children: ReactNode }) {
  return (
    <em className="italic font-normal text-[#C4785A]">{children}</em>
  );
}

export function ItalicAccentLight({ children }: { children: ReactNode }) {
  return (
    <em className="italic font-normal text-[#D4A080]">{children}</em>
  );
}
