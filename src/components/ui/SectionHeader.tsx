type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export default function SectionHeader({ eyebrow, title, subtitle, align = "left" }: Props) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`mb-8 md:mb-10 lg:mb-12 max-w-2xl ${alignClass}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="font-serif text-3xl md:text-4xl font-semibold text-mars-text tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 md:mt-4 text-mars-muted text-base md:text-lg font-light leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`mt-4 md:mt-5 h-px w-12 bg-mars-gold/40 ${align === "center" ? "mx-auto" : ""}`} />
    </div>
  );
}
