const variants = [
  {
    shell:
      "border-[#2f8f46] bg-[#2f8f46]/[0.18] text-[#1f6b32] shadow-[0_0_0_1px_rgba(47,143,70,0.25)] hover:bg-[#2f8f46]/[0.3] hover:shadow-[0_8px_20px_rgba(47,143,70,0.35)] dark:border-[#7fd962] dark:bg-[#7fd962]/[0.2] dark:text-[#b6f5a0] dark:shadow-[0_0_0_1px_rgba(127,217,98,0.3)] dark:hover:bg-[#7fd962]/[0.32] dark:hover:shadow-[0_8px_20px_rgba(127,217,98,0.35)]",
    dot: "bg-[#2f8f46] dark:bg-[#7fd962]",
  },
  {
    shell:
      "border-[#1f7f98] bg-[#1f7f98]/[0.18] text-[#155e72] shadow-[0_0_0_1px_rgba(31,127,152,0.25)] hover:bg-[#1f7f98]/[0.3] hover:shadow-[0_8px_20px_rgba(31,127,152,0.35)] dark:border-[#6ec6e2] dark:bg-[#6ec6e2]/[0.2] dark:text-[#b7eaf7] dark:shadow-[0_0_0_1px_rgba(110,198,226,0.3)] dark:hover:bg-[#6ec6e2]/[0.32] dark:hover:shadow-[0_8px_20px_rgba(110,198,226,0.35)]",
    dot: "bg-[#1f7f98] dark:bg-[#6ec6e2]",
  },
  {
    shell:
      "border-[#9a6b12] bg-[#9a6b12]/[0.18] text-[#7a540c] shadow-[0_0_0_1px_rgba(154,107,18,0.25)] hover:bg-[#9a6b12]/[0.3] hover:shadow-[0_8px_20px_rgba(154,107,18,0.35)] dark:border-[#e5c07b] dark:bg-[#e5c07b]/[0.2] dark:text-[#f3dfb0] dark:shadow-[0_0_0_1px_rgba(229,192,123,0.3)] dark:hover:bg-[#e5c07b]/[0.32] dark:hover:shadow-[0_8px_20px_rgba(229,192,123,0.35)]",
    dot: "bg-[#9a6b12] dark:bg-[#e5c07b]",
  },
] as const;

type SkillBadgeProps = {
  label: string;
  index?: number;
};

export function SkillBadge({ label, index = 0 }: SkillBadgeProps) {
  const variant = variants[index % variants.length];

  return (
    <li
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold tracking-wide transition duration-150 hover:-translate-y-0.5 hover:scale-105 ${variant.shell}`}
    >
      <span
        className={`size-1.5 shrink-0 rounded-full ${variant.dot} group-hover:animate-pulse`}
        aria-hidden
      />
      {label}
    </li>
  );
}
