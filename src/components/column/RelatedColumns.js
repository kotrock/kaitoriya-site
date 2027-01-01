import Link from "next/link";
import { columns } from "@/data/site";

export default function RelatedColumns({ currentSlug, count = 3 }) {
  const related = columns
    .filter((c) => c.slug !== currentSlug)
    .slice(0, count);

  if (related.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-base font-bold text-[#26221e]">関連コラム</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {related.map((c) => (
          <Link
            key={c.slug}
            href={`/column/${c.slug}`}
            className="flex flex-col gap-1.5 bg-white border border-[#ece6dc] rounded-xl p-5 hover:border-[#d8d2c8] transition-colors"
          >
            <span className="text-xs text-[#726b5e]">{c.date}</span>
            <span className="text-sm font-bold text-[#26221e] leading-snug">
              {c.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
