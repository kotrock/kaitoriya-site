export default function ArticleSection({ id, title, gap = "gap-4", children }) {
  return (
    <section id={id} className={`flex flex-col ${gap} scroll-mt-24`}>
      <h2 className="flex items-center gap-3 text-lg font-bold text-[#26221e]">
        <span
          className="w-1.5 h-5 rounded-full bg-[#b3242b] shrink-0"
          aria-hidden="true"
        />
        {title}
      </h2>
      {children}
    </section>
  );
}
