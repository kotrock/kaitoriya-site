import PageHero from "@/components/PageHero";
import ColumnCard from "@/components/column/ColumnCard";
import { columns } from "@/data/site";

export const metadata = {
  title: "買取コラム | アダルトDVD買取の高買屋",
  description: "アダルトDVD・ブルーレイの買取査定に役立つコラムをお届けします。",
  alternates: {
    canonical: "/column",
  },
};

// アイキャッチ画像がある記事だけここに登録する（新しい画像は作らない）。
const EYECATCH_BY_SLUG = {
  "dvd-takuhai-kaitori-flow": { src: "/dvd_flow_eyecatch.png" },
};

export default function ColumnPage() {
  return (
    <>
      <PageHero
        eyebrow="COLUMN"
        title="買取コラム"
        lead="査定の参考になる情報を少しずつ更新していきます。"
      />
      <section className="w-full px-6 md:px-8 py-14">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {columns.map((c) => (
            <ColumnCard
              key={c.slug}
              column={c}
              eyecatch={EYECATCH_BY_SLUG[c.slug]}
            />
          ))}
        </div>
      </section>
    </>
  );
}
