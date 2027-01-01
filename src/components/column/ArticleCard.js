// 記事本体（ヒーローの下〜関連コラムの上）を白い面に載せ、ベージュの地と区別する。
export default function ArticleCard({ children }) {
  return (
    <div className="bg-white rounded-3xl border border-[#ece6dc] shadow-sm shadow-black/5 px-4 sm:px-10 py-8 sm:py-12">
      {children}
    </div>
  );
}
