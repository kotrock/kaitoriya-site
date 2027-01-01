export default function TableOfContents({ sections }) {
  return (
    <nav
      aria-label="目次"
      className="bg-[#f7f3ee] rounded-2xl p-6 flex flex-col gap-2.5"
    >
      <h2 className="text-sm font-bold text-[#26221e]">目次</h2>
      <ol className="list-decimal list-inside text-sm text-[#5c554d] flex flex-col gap-1.5">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="hover:text-[#b3242b] hover:underline">
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
