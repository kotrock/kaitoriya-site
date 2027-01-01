import Link from "next/link";
import PageHero from "@/components/PageHero";
import TrackedLink from "@/components/TrackedLink";
import {
  siteUrl,
  company,
  payoutOptions,
  firstTimeBonusTiers,
  boxBonus,
  ogImage,
} from "@/data/site";
import { isCampaignActive, getCurrentBonus, getBoxBonusMinCount } from "@/lib/campaign";

const PAGE_PATH = "/column/karisatei-speed-kaitori-chigai";
const PAGE_URL = `${siteUrl}${PAGE_PATH}`;
const PUBLISHED_DATE = "2027-01-01";

const title =
  "仮査定とスピード買取の違い｜DVD・ブルーレイ宅配買取の選び方 | アダルトDVD買取の高買屋";
const description =
  "高買屋の「仮査定」と「スピード買取」の違いを表で比べます。先に金額の目安を知りたい方は仮査定、早く受け取りたい方はスピード買取。身分証を出すタイミングや入金までの流れも説明します。";
const h1Title = "仮査定とスピード買取の違い どちらで申し込むか迷ったら";

// キャンペーン有無はリクエスト時点の日付で判定する必要があるため、このページは
// 静的生成のまま固定化せず、短い間隔でISR再生成する。
export const revalidate = 60;

export const metadata = {
  title,
  description,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title,
    description,
    url: PAGE_PATH,
    siteName: "高買屋",
    locale: "ja_JP",
    type: "website",
    images: [{ ...ogImage, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: ogImage.url, alt: title }],
  },
};

const comparisonRows = [
  {
    label: "こんな方に",
    provisional: "先に金額の目安を知ってから送りたい",
    speed: "早く受け取りたい・金額はおまかせでよい",
  },
  {
    label: "申込み時の身分証",
    provisional: "不要",
    speed: "必要（顔写真＋身分証）",
  },
  {
    label: "身分証を出すのは",
    provisional: "仮査定額を見て、送ると決めたとき（発送確定フォーム）",
    speed: "申込み時",
  },
  {
    label: "金額がわかるのは",
    provisional: "送る前に仮査定額、商品到着後に正式な査定額",
    speed: "商品到着後の査定結果",
  },
  {
    label: "買取の成立",
    provisional: "商品到着後の正式な査定額に承諾した時点（発送前ならキャンセル無料）",
    speed: "商品を発送した時点",
  },
  {
    label: "お支払いまで",
    provisional: "発送確定の手続きが入るぶん、スピード買取より日数がかかります",
    speed: "店舗到着後、最短翌日にお振込み",
  },
  {
    label: "コミックのみ",
    provisional: "10冊以上で受付",
    speed: "受付なし",
  },
];

const articleFaqs = [
  {
    q: "迷ったらどちらがいいですか？",
    a: "初めてで金額が気になる方は仮査定、早さを優先したい方はスピード買取がおすすめです。",
  },
];

export default function KarisateiSpeedKaitoriChigaiPage() {
  const campaignActive = isCampaignActive();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: h1Title,
    description,
    datePublished: PUBLISHED_DATE,
    dateModified: PUBLISHED_DATE,
    author: {
      "@type": "Organization",
      name: company.name,
    },
    publisher: {
      "@type": "Organization",
      name: company.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}${ogImage.url}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": PAGE_URL,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: articleFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "買取コラム",
        item: `${siteUrl}/column`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "仮査定とスピード買取の違い",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero eyebrow="COLUMN" title={h1Title} />
      <section className="w-full px-6 md:px-8 py-8 md:py-14">
        <article className="max-w-[700px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-4 sm:gap-5">
            <nav
              aria-label="パンくずリスト"
              className="-mt-4 flex flex-wrap items-center gap-1.5 text-xs text-[#726b5e]"
            >
              <Link href="/" className="hover:text-[#b3242b] hover:underline">
                ホーム
              </Link>
              <span>›</span>
              <Link
                href="/column"
                className="hover:text-[#b3242b] hover:underline"
              >
                コラム
              </Link>
              <span>›</span>
              <span>仮査定とスピード買取の違い</span>
            </nav>

            <div className="flex flex-col gap-2">
              <p className="text-sm leading-loose text-[#5c554d]">
                高買屋の申込みフォームには「仮査定」と「スピード買取」の2つのコースがあります。
              </p>
              <p className="text-sm leading-loose text-[#5c554d]">
                どちらも送料・査定は無料で、
                {firstTimeBonusTiers.tier1.minCount}
                本から申し込めます。違うのは「金額を知るタイミング」と「身分証を出すタイミング」です。
              </p>
            </div>
          </div>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-[#26221e]">
              ひと目でわかる違い
            </h2>
            <div className="overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0">
              <table className="min-w-[620px] w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-[#ece6dc]">
                <caption className="sr-only">
                  仮査定とスピード買取の違い
                </caption>
                <thead>
                  <tr className="bg-[#26221e] text-white text-[13px]">
                    <th scope="col" className="py-3 px-5 text-left font-bold">
                      &nbsp;
                    </th>
                    <th scope="col" className="py-3 px-5 text-left font-bold">
                      仮査定
                    </th>
                    <th scope="col" className="py-3 px-5 text-left font-bold">
                      スピード買取
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr
                      key={row.label}
                      className="border-t border-[#ece6dc] even:bg-[#f7f3ee]"
                    >
                      <th
                        scope="row"
                        className="py-3.5 px-5 text-left font-bold text-[#26221e]"
                      >
                        {row.label}
                      </th>
                      <td className="py-3.5 px-5 text-[#5c554d]">
                        {row.provisional}
                      </td>
                      <td className="py-3.5 px-5 text-[#5c554d]">
                        {row.speed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-[#26221e]">
              仮査定がおすすめの方
            </h2>
            <ul className="list-disc list-inside text-sm leading-loose text-[#5c554d] flex flex-col gap-1">
              <li>いくらになるか分からないまま送るのが不安な方</li>
              <li>本数が多く、送る前に目安を知っておきたい方</li>
              <li>
                コミックだけを売りたい方（10冊以上、仮査定のみの受付です）
              </li>
            </ul>
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold text-[#26221e]">
                仮査定の流れ
              </h3>
              <ol className="list-decimal list-inside text-sm leading-loose text-[#5c554d] flex flex-col gap-2.5">
                <li>
                  申込みフォームで「仮査定」を選び、DVD・ブルーレイなどの本数と、背表紙が見える商品の写真（20枚まで）を送る（作品名の入力や身分証は不要）
                </li>
                <li>メールで仮査定額が届く</li>
                <li>
                  金額に納得したら、
                  <Link
                    href="/shipping-confirm"
                    className="text-[#b3242b] hover:underline"
                  >
                    発送確定フォーム
                  </Link>
                  で身分証を登録
                </li>
                <li>登録後の画面に出る送り先へ、着払いで発送</li>
                <li>
                  商品到着後、正式な査定額をメールでご案内 →
                  承諾いただいた時点で買取成立 → お支払い
                </li>
              </ol>
              <p className="text-xs text-[#726b5e] leading-relaxed">
                仮査定額は、商品到着後の現物確認で正式な査定額と異なる場合があります。発送後、現物確認の結果、正式査定額が仮査定額と大きく異なる場合はご返送も可能ですが、その際の返送料はお客様のご負担となります。
              </p>
              <p className="text-xs text-[#726b5e] leading-relaxed">
                仮査定額のご案内後、発送前であればいつでもキャンセル可能です（キャンセル料等は一切かかりません）。
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-[#26221e]">
              スピード買取がおすすめの方
            </h2>
            <ul className="list-disc list-inside text-sm leading-loose text-[#5c554d] flex flex-col gap-1">
              <li>できるだけ早くお金を受け取りたい方</li>
              <li>申込みのやり取りを少なくしたい方</li>
            </ul>
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-bold text-[#26221e]">
                スピード買取の流れ
              </h3>
              <ol className="list-decimal list-inside text-sm leading-loose text-[#5c554d] flex flex-col gap-2.5">
                <li>
                  申込みフォームで「スピード買取」を選び、顔写真と身分証を添えて申し込む
                </li>
                <li>
                  完了画面とメールに出る送り先へ、着払いで発送（この時点で買取成立）
                </li>
                <li>
                  商品到着後、査定結果をメールでご案内。受け取り口座はこのメールで伺います
                </li>
                <li>お支払い</li>
              </ol>
              <p className="text-sm text-[#5c554d]">
                申込みから入金までの詳しい流れは
                <Link
                  href="/column/dvd-takuhai-kaitori-flow"
                  className="text-[#b3242b] font-bold hover:underline"
                >
                  「はじめてのDVD・ブルーレイ宅配買取の流れ」
                </Link>
                で、写真つきで説明しています。
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-[#26221e]">
              どちらのコースでも同じこと
            </h2>
            <ul className="list-disc list-inside text-sm leading-loose text-[#5c554d] flex flex-col gap-1.5">
              <li>
                DVD・ブルーレイ（イメージ作品を含む）は
                {firstTimeBonusTiers.tier1.minCount}本から
              </li>
              <li>
                送料・査定は無料（沖縄・離島を除く。着払いで送れます。段ボール5箱まで）
              </li>
              <li>
                送り先：{company.postalCode} {company.address}{" "}
                {company.shipTo}。運送会社はどこでも大丈夫です
              </li>
              <li>
                段ボールをご自身で用意した場合 +{boxBonus.amount}（
                {getBoxBonusMinCount()}点以上）
              </li>
              <li>
                受け取りはPayPayなら +{payoutOptions.paypayBonus}
                。銀行振込は手数料{payoutOptions.bankFee}
                を買取金額から差し引きます
              </li>
              <li>
                初めての方の特典（{firstTimeBonusTiers.tier1.minCount}〜
                {firstTimeBonusTiers.tier1.maxCount}本 +
                {firstTimeBonusTiers.tier1.bonus}／
                {firstTimeBonusTiers.tier2.minCount}本以上 +{getCurrentBonus()}
                {campaignActive && "（期間限定）"}）はどちらのコースでも対象です
              </li>
            </ul>
            <p className="text-sm text-[#5c554d]">
              特典の条件と終了日は
              <Link
                href="/tokuhou"
                className="text-[#b3242b] font-bold hover:underline"
              >
                「特定商取引法に基づく表記」
              </Link>
              をご覧ください。
            </p>
          </section>

          <section className="flex flex-col gap-3.5">
            <h2 className="text-lg font-bold text-[#26221e]">
              よくある質問
            </h2>
            {articleFaqs.map((faq) => (
              <div
                key={faq.q}
                className="border border-[#ece6dc] rounded-xl py-5 px-6 flex flex-col gap-2 bg-white"
              >
                <div className="flex gap-2.5 text-sm font-bold text-[#26221e]">
                  <span className="text-[#b3242b]">Q</span>
                  {faq.q}
                </div>
                <div className="flex gap-2.5 text-[13px] leading-loose text-[#5c554d]">
                  <span className="text-[#726b5e] font-bold">A</span>
                  {faq.a}
                </div>
              </div>
            ))}
          </section>

          <div className="flex justify-center">
            <TrackedLink
              href="/application"
              cta_location="karisatei_speed_chigai_end"
              className="bg-[#b3242b] text-white text-sm font-bold py-3.5 px-8 rounded-full hover:bg-[#8f1c22]"
            >
              買取のお申込み
            </TrackedLink>
          </div>

          <div className="text-center">
            <Link
              href="/column"
              className="text-sm font-bold text-[#b3242b] hover:underline"
            >
              ← コラム一覧に戻る
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
