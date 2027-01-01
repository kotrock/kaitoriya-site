import Link from "next/link";
import Image from "next/image";
import ColumnHero from "@/components/column/ColumnHero";
import ArticleCard from "@/components/column/ArticleCard";
import ArticleBreadcrumb from "@/components/column/ArticleBreadcrumb";
import TableOfContents from "@/components/column/TableOfContents";
import ArticleSection from "@/components/column/ArticleSection";
import StepList from "@/components/column/StepList";
import RelatedColumns from "@/components/column/RelatedColumns";
import TrackedLink from "@/components/TrackedLink";
import {
  firstTimeBonusTiers,
  boxBonus,
  minimumGuarantee,
  payoutOptions,
} from "@/data/site";
import {
  isCampaignActive,
  getCurrentBonus,
  getBoxBonusMinCount,
} from "@/lib/campaign";
import { estimateReadMinutes } from "@/lib/readingTime";

const SLUG = "dvd-takuhai-kaitori-flow";

const title =
  "はじめてのDVD・ブルーレイ宅配買取の流れ｜5本から・初回特典あり | アダルトDVD買取の高買屋";
const description =
  "DVD・ブルーレイを宅配で売る流れを、申込みから入金まで4つのステップで説明します。5本から申込みOK。送料・査定は無料、銀行振込は手数料300円（PayPayは無料で+300円）。初めての方は本数に応じた特典があります。";
const h1Title = "はじめてのDVD・ブルーレイ宅配買取 申込みから入金までの流れ";

export const metadata = {
  title,
  description,
  alternates: {
    canonical: `/column/${SLUG}`,
  },
  openGraph: {
    title,
    description,
    url: `/column/${SLUG}`,
    siteName: "高買屋",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/dvd_flow_eyecatch.png",
        width: 1200,
        height: 630,
        alt: "はじめてのDVD・ブルーレイ宅配買取 申込みから入金までの流れ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      {
        url: "/dvd_flow_eyecatch.png",
        alt: "はじめてのDVD・ブルーレイ宅配買取 申込みから入金までの流れ",
      },
    ],
  },
};

// キャンペーン有無はリクエスト時点の日付で判定する必要があるため、このページは
// 静的生成のまま固定化せず、短い間隔でISR再生成する。
export const revalidate = 60;

const tocSections = [
  { id: "minimum-count", label: `${firstTimeBonusTiers.tier1.minCount}本から申し込めます` },
  { id: "flow", label: "申込みから入金までの流れ" },
  { id: "bonus", label: "初めての方の特典" },
  { id: "before-appraisal", label: "査定の前に知っておきたいこと" },
];

export default function DvdTakuhaiKaitoriFlowPage() {
  const campaignActive = isCampaignActive();
  const boxBonusMinCount = getBoxBonusMinCount();
  // 「初めて12本＋段ボール用意」の計算例用。site.jsの金額文字列（"1,000円"等）を
  // 数値化して合算する（直書きしない）。
  const exampleBonusTotal =
    Number(getCurrentBonus().replace(/[^0-9]/g, "")) +
    Number(boxBonus.amount.replace(/[^0-9]/g, ""));

  const steps = [
    {
      title: "申込みフォームから申し込む",
      body: "本人確認書類のご提出が必要です（スピードコースは申込み時に、仮査定コースは発送手続き時にご提出いただきます）。",
    },
    {
      title: "商品を段ボールに詰めて送る",
      body: (
        <>
          着払いで送れます。段ボールをご自身で用意した場合は+
          <strong className="font-bold text-[#b3242b]">{boxBonus.amount}</strong>
          （ディスクのみ・レンタル品等を除く{boxBonusMinCount}点以上）。初めての方も2回目以降の方も対象で、初回特典と併用できます（例：初めて12本＋段ボール用意 → +
          <strong className="font-bold text-[#b3242b]">
            {exampleBonusTotal.toLocaleString("ja-JP")}円
          </strong>
          ）。
        </>
      ),
    },
    {
      title: "査定結果をメールでお知らせ",
      body: "商品到着後、現物を確認のうえ査定結果をメールでご連絡いたします。",
    },
    {
      title: "お支払い",
      body: (
        <>
          銀行振込（手数料{payoutOptions.bankFee}）またはPayPay。PayPayで受け取ると+
          <strong className="font-bold text-[#b3242b]">
            {payoutOptions.paypayBonus}
          </strong>
          。銀行振込の場合、振込先口座は査定結果のメールでお伺いします。
        </>
      ),
    },
  ];

  const readMinutes = estimateReadMinutes([
    "棚で眠っているDVDやブルーレイ。お店に持っていくのは手間でも、宅配買取なら家から送るだけです。このページでは、高買屋で初めて売るときの流れと、初めての方の特典をまとめました。",
    "DVD・ブルーレイ（イメージDVD・BD含む）は5本から買取可能です。アダルトコミックのみの場合は10冊以上、仮査定申請でのみお申し込みいただけます。送料・査定は無料です（送料は着払い、段ボールは5箱まで無料）。銀行振込は手数料300円、PayPayは無料で+300円です",
    "申込みフォームから申し込む本人確認書類のご提出が必要です商品を段ボールに詰めて送る着払いで送れます査定結果をメールでお知らせ商品到着後現物を確認のうえ査定結果をメールでご連絡いたしますお支払い銀行振込またはPayPay",
    "初回・5本以上なら、特典込みで最低1,000円を保証します（条件あり）。お一人様1回です。本査定で買取できない商品は本数に含みません。まとめ買いボーナスとは併用できません。セット商品は1点として数えます。段ボール持参とは併用できます。終了日は2027年2月28日までです。",
    "同じ商品の2本目以降は買取金額が半額になります。限定版は通常版と同じ扱いです。",
  ]);

  return (
    <>
      <ColumnHero
        title={h1Title}
        readMinutes={readMinutes}
        eyecatch={{
          src: "/dvd_flow_eyecatch.png",
          alt: "はじめてのDVD・ブルーレイ宅配買取 申込みから入金までの流れ",
          width: 1200,
          height: 630,
        }}
      />
      <section className="w-full px-6 md:px-8 py-8 md:py-14">
        <div className="max-w-[700px] mx-auto flex flex-col gap-8">
        <ArticleCard>
        <article className="flex flex-col gap-10">
          <div className="flex flex-col gap-4 sm:gap-5">
            <ArticleBreadcrumb current="はじめてのDVD・ブルーレイ宅配買取の流れ" />
            <div className="flex flex-col gap-3">
              <p className="text-base leading-[1.9] text-[#5c554d]">
                棚で眠っているDVDやブルーレイ。お店に持っていくのは手間でも、宅配買取なら家から送るだけです。
              </p>
              <p className="text-base leading-[1.9] text-[#5c554d]">
                このページでは、高買屋で初めて売るときの流れと、初めての方の特典をまとめました。
              </p>
            </div>
          </div>

          <TableOfContents sections={tocSections} />

          <ArticleSection
            id="minimum-count"
            number="01"
            title={`${firstTimeBonusTiers.tier1.minCount}本から申し込めます`}
          >
            <ul className="list-disc list-inside text-base leading-[1.9] text-[#5c554d] flex flex-col gap-1.5">
              <li>
                DVD・ブルーレイ（イメージDVD・BD含む）は
                {firstTimeBonusTiers.tier1.minCount}本から買取可能です
              </li>
              <li>
                アダルトコミックのみの場合は10冊以上、仮査定申請でのみお申し込みいただけます
              </li>
              <li>
                送料・査定は無料です（送料は着払い、段ボールは5箱まで無料）。銀行振込は手数料300円、PayPayは無料で+300円です
              </li>
            </ul>
          </ArticleSection>

          <ArticleSection id="flow" number="02" title="申込みから入金までの流れ">
            <div className="hidden md:block">
              <Image
                src="/dvd_flow_steps_pc.png"
                alt="STEP1 申込み、STEP2 発送、STEP3 査定結果、STEP4 入金"
                width={1200}
                height={400}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="md:hidden">
              <Image
                src="/dvd_flow_steps_sp.png"
                alt="STEP1 申込み、STEP2 発送、STEP3 査定結果、STEP4 入金"
                width={750}
                height={1080}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <StepList steps={steps} />
            <p className="text-sm text-[#5c554d]">
              先に金額を知りたい方は仮査定コースもあります（詳しくは
              <Link
                href="/faq"
                className="text-[#b3242b] font-bold hover:underline"
              >
                よくある質問
              </Link>
              へ）。
            </p>
          </ArticleSection>

          <ArticleSection id="bonus" number="03" title="初めての方の特典">
            <div className="bg-white rounded-2xl overflow-hidden border border-[#ece6dc]">
              <table className="w-full border-collapse text-sm">
                <caption className="sr-only">
                  初めてのご利用特典の本数ごとの金額
                </caption>
                <thead>
                  <tr className="bg-[#26221e] text-white text-[13px]">
                    <th scope="col" className="py-3 px-5 text-left font-bold">
                      本数
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-5 text-right font-bold"
                    >
                      特典
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#ece6dc]">
                    <th
                      scope="row"
                      className="py-3 px-5 text-left font-bold text-[#26221e] whitespace-nowrap"
                    >
                      {firstTimeBonusTiers.tier1.minCount}〜
                      {firstTimeBonusTiers.tier1.maxCount}本
                    </th>
                    <td className="py-3 px-5 text-right font-extrabold text-[#b3242b] whitespace-nowrap">
                      +{firstTimeBonusTiers.tier1.bonus}
                    </td>
                  </tr>
                  <tr className="border-t border-[#ece6dc] even:bg-[#f7f3ee]">
                    <th
                      scope="row"
                      className="py-3 px-5 text-left font-bold text-[#26221e] whitespace-nowrap"
                    >
                      {firstTimeBonusTiers.tier2.minCount}本以上
                    </th>
                    <td className="py-3 px-5 text-right font-extrabold text-[#b3242b] whitespace-nowrap">
                      +{getCurrentBonus()}
                      {campaignActive && "（期間限定）"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-base leading-[1.9] text-[#5c554d]">
              初回・{minimumGuarantee.minCount}
              本以上なら、特典込みで最低
              <strong className="font-bold text-[#b3242b]">
                {minimumGuarantee.amount}
              </strong>
              を保証します（条件あり）。
            </p>
            <ul className="list-disc list-inside text-base leading-[1.9] text-[#5c554d] flex flex-col gap-1">
              <li>お一人様1回です</li>
              <li>本査定で買取できない商品は本数に含みません</li>
              <li>まとめ買いボーナスとは併用できません（高いほうを適用）</li>
              <li>セット商品は1点として数えます</li>
              <li>
                段ボール持参+
                <strong className="font-bold text-[#b3242b]">
                  {boxBonus.amount}
                </strong>
                とは併用できます
              </li>
              <li>終了日は2027年2月28日までです。予告なく変更・終了する場合があります</li>
            </ul>
            <p className="text-sm text-[#5c554d]">
              特典の詳しい条件は
              <Link
                href="/campaign"
                className="text-[#b3242b] font-bold hover:underline"
              >
                初回特典の詳しい条件
              </Link>
              をご覧ください。
            </p>
          </ArticleSection>

          <ArticleSection id="before-appraisal" number="04" title="査定の前に知っておきたいこと">
            <ul className="list-disc list-inside text-base leading-[1.9] text-[#5c554d] flex flex-col gap-1.5">
              <li>同じ商品の2本目以降は買取金額が半額になります</li>
              <li>限定版は通常版と同じ扱いです</li>
            </ul>
            <p className="text-sm text-[#5c554d]">
              詳しくは
              <Link
                href="/faq"
                className="text-[#b3242b] font-bold hover:underline"
              >
                よくある質問
              </Link>
              へ。
            </p>
          </ArticleSection>

          <div className="flex justify-center">
            <TrackedLink
              href="/application"
              cta_location="dvd_flow_end"
              className="bg-[#b3242b] text-white text-sm font-bold py-3.5 px-8 rounded-full hover:bg-[#8f1c22]"
            >
              買取のお申込み
            </TrackedLink>
          </div>
        </article>
        </ArticleCard>

          <RelatedColumns currentSlug={SLUG} />

          <div className="text-center">
            <Link
              href="/column"
              className="text-sm font-bold text-[#b3242b] hover:underline"
            >
              ← コラム一覧に戻る
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
