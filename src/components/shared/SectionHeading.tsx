import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  titleAs = "h2",
}: SectionHeadingProps) {
  const HeadingTag = titleAs;
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-medium tracking-[0.18em] text-[var(--brand-accent)]">
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
        style={{ textWrap: "balance" }}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-[1.0625rem]">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
