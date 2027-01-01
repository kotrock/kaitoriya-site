import Link from "next/link";

export default function ArticleBreadcrumb({ current }) {
  return (
    <nav
      aria-label="パンくずリスト"
      className="flex flex-wrap items-center gap-1.5 text-xs text-[#726b5e]"
    >
      <Link href="/" className="hover:text-[#b3242b] hover:underline">
        ホーム
      </Link>
      <span>›</span>
      <Link href="/column" className="hover:text-[#b3242b] hover:underline">
        コラム
      </Link>
      <span>›</span>
      <span>{current}</span>
    </nav>
  );
}
