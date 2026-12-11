type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: Props) {
  return (
    <div className={centered ? "mx-auto mb-10 max-w-2xl text-center sm:mb-14" : "mb-10 max-w-2xl sm:mb-14"}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold text-[#f0a0b5]">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-black leading-[1.08] tracking-tight text-[#f6ecef] sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-xl leading-7 text-[#b9a3aa]">{description}</p>
      )}
    </div>
  );
}
