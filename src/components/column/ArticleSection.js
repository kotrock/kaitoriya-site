export default function ArticleSection({
  id,
  number,
  title,
  gap = "gap-4",
  children,
}) {
  return (
    <section id={id} className={`flex flex-col ${gap} scroll-mt-24`}>
      <h2 className="flex items-center gap-2.5 rounded-r-lg border-l-4 border-[#b3242b] bg-[#fbe9e6] py-2.5 pl-4 pr-4 text-lg font-bold text-[#26221e]">
        {number && (
          <span className="shrink-0 text-xs font-extrabold tracking-wide text-[#b3242b]">
            {number}
          </span>
        )}
        {title}
      </h2>
      {children}
    </section>
  );
}
