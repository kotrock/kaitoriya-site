import Link from "next/link";
import Image from "next/image";
import CodeEyecatch from "@/components/column/CodeEyecatch";
import { codeEyecatchBySlug } from "@/components/column/codeEyecatchContent";

export default function ColumnCard({ column, eyecatch }) {
  const codeEyecatch = !eyecatch ? codeEyecatchBySlug[column.slug] : null;

  return (
    <Link
      href={`/column/${column.slug}`}
      className="flex flex-col bg-white border border-[#ece6dc] rounded-2xl overflow-hidden hover:border-[#d8d2c8] hover:-translate-y-0.5 transition-all"
    >
      <div className="aspect-[16/9] relative">
        {eyecatch ? (
          <Image
            src={eyecatch.src}
            alt={column.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : codeEyecatch ? (
          <div className="absolute inset-0">
            <CodeEyecatch {...codeEyecatch} compact />
          </div>
        ) : (
          <div className="w-full h-full bg-[#f7f3ee]" />
        )}
      </div>
      <div className="flex flex-col gap-2 p-6">
        <span className="text-xs text-[#726b5e]">{column.date}</span>
        <span className="text-base font-bold text-[#26221e] leading-snug">
          {column.title}
        </span>
        <span className="text-sm text-[#5c554d] leading-relaxed line-clamp-3">
          {column.excerpt}
        </span>
        <span className="text-sm font-bold text-[#b3242b] mt-1">読む →</span>
      </div>
    </Link>
  );
}
