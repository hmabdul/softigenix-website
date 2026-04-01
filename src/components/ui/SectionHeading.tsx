type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  /** Dark band (e.g. slate hero strip) */
  invert?: boolean;
};

export function SectionHeading({ id, eyebrow, title, subtitle, align = "center", invert = false }: SectionHeadingProps) {
  const wrap = align === "center" ? "text-center" : "text-left";
  const sub = align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl";
  const eyebrowCls = invert ? "section-eyebrow-invert" : "section-eyebrow";

  return (
    <div className={wrap}>
      {eyebrow ? <p className={`${eyebrowCls} mb-3`}>{eyebrow}</p> : null}
      <h2
        id={id}
        className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15] ${
          invert ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${sub} ${invert ? "text-slate-300" : "text-slate-600"}`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
