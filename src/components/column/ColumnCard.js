import Link from "next/link";
import Image from "next/image";

const FALLBACK_GRADIENTS = [
  "from-[#b3242b] to-[#8f1c22]",
  "from-[#26221e] to-[#3a332c]",
  "from-[#caa06a] to-[#a9824f]",
];

function fallbackGradient(slug) {
  const sum = [...slug].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return FALLBACK_GRADIENTS[sum % FALLBACK_GRADIENTS.length];
}

export default function ColumnCard({ column, eyecatch }) {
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
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${fallbackGradient(
              column.slug
            )} flex items-center justify-center`}
          >
            <span className="text-white/90 text-sm font-bold tracking-wide px-4 text-center">
              COLUMN
            </span>
          </div>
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
