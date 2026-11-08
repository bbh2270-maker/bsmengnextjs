type SectionHeadingProps = {
  badge?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
};

export default function SectionHeading({
  badge,
  title,
  description,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : ''}`}>
      {badge && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${
          light
            ? 'bg-white/10 text-accent-light'
            : 'bg-accent/10 text-accent'
        }`}>
          {badge}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 text-balance ${
        light ? 'text-white' : 'text-navy-900'
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg leading-relaxed ${
          light ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {description}
        </p>
      )}
    </div>
  );
}
