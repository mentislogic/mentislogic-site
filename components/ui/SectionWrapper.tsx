import { type HTMLAttributes } from "react";

type SectionWrapperProps = HTMLAttributes<HTMLElement>;

export function SectionWrapper({
  className = "",
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <section
      className={`mx-auto w-full max-w-[1200px] px-6 py-20 md:py-[120px] ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}
