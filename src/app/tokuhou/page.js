import PageHero from "@/components/PageHero";
import {
  company,
  payoutOptions,
  campaign,
  firstTimeBonusTiers,
  boxBonus,
  minimumGuarantee,
  bonusStackingNote,
  ogImage,
} from "@/data/site";
import { getBoxBonusMinCount } from "@/lib/campaign";

const title = "特定商取引法 | アダルトDVD買取の高買屋";
const description =
  "高買屋の特定商取引法に基づく表記です。社名・所在地・連絡先・送料・お支払い方法・キャンセルについてご案内します。";

export const metadata = {
  title,
  description,
  alternates: {
    canonical: "/tokuhou",
  },
  openGraph: {
    title,
    description,
    url: "/tokuhou",
    siteName: "高買屋",
    locale: "ja_JP",
    type: "website",
    images: [{ ...ogImage, alt: title }],
  },
};

const rows = [
  ["社名", company.legalName],
  ["代表取締役社長", company.representative],
  ["所在地", `${company.postalCode}　${company.address}`],
  [
    "連絡先",
    `電話番号　${company.phone}　メールアドレス　${company.email}　（受付時間：${company.phoneHours}）`,
  ],
  ["送料", "ヤマト運輸／郵便局／佐川急便　全国一律：無料　※沖縄・離島除く"],
  [
    "お支払い",
    [
      `銀行振込　${company.bank}（振込手数料${payoutOptions.bankFee}）`,
      `PayPay受け取り（${payoutOptions.paypayBonus}プラスでお支払い）`,
      "※振込手数料のお取扱いは2026年12月29日以降のお申込みから適用します",
    ],
  ],
  [
    "買取特典・査定条件",
    [
      {
        heading: "初めての方の特典",
        items: [
          "初めてご利用の方（お一人様1回限り）が対象です",
          `${firstTimeBonusTiers.tier1.minCount}〜${firstTimeBonusTiers.tier1.maxCount}本で査定額に+${firstTimeBonusTiers.tier1.bonus}、${firstTimeBonusTiers.tier2.minCount}本以上で+${campaign.normalBonus}を上乗せします`,
          bonusStackingNote,
        ],
      },
      {
        heading: "段ボールをご自身で用意した場合",
        items: [
          `発送用の段ボールをご自身でご用意いただく場合は、ディスクのみ・レンタル品等を除く${getBoxBonusMinCount()}点以上で+${boxBonus.amount}の特典があります（2回目以降の方も対象です）`,
        ],
      },
      {
        heading: "最低保証",
        items: [
          `買取対象商品${minimumGuarantee.minCount}本以上の場合、特典を含めた買取金額が最低${minimumGuarantee.amount}になるよう保証します（査定額と、適用される特典の合計が${minimumGuarantee.amount}に満たない場合のみ${minimumGuarantee.amount}まで引き上げる保証で、特典に加えてさらに上乗せするものではありません）`,
          "本査定で買取できない商品（コピー品・状態不良等）は本数に含みません",
          `買取対象商品が${minimumGuarantee.minCount}本未満になった場合は対象外です`,
          `銀行振込で振込手数料（${payoutOptions.bankFee}）を差し引いた後でも、この保証額を下回りません`,
        ],
      },
      {
        heading: "本数の数え方",
        items: [
          "同じ商品を複数お売りいただく場合、2本目以降は半額で査定します",
          "DVDとブルーレイは別の商品として数え、同じタイトルの限定版と通常版は同じ商品として数えます",
        ],
      },
      {
        heading: null,
        items: [
          "初めてのご利用特典と買取金額の最低保証の終了日は2027年2月28日までです",
          "予告なく内容を変更・終了する場合があります",
        ],
      },
    ],
  ],
  [
    "キャンセルについて",
    [
      {
        heading: "スピード買取（仮査定なし）",
        items: [
          "発送前であればキャンセル可能です",
          "商品をご発送いただいた時点でご成約となり、発送後のキャンセルはお受けできません",
        ],
      },
      {
        heading: "仮査定（仮査定あり）",
        items: [
          "仮査定額のご案内後、発送前であればいつでもキャンセル可能です（キャンセル料等はかかりません）",
          "発送後、現物確認の結果、正式査定額が仮査定額と大きく異なる場合はご返送も可能ですが、その際の返送料はお客様のご負担となります",
        ],
      },
    ],
  ],
];

function RowValue({ value }) {
  if (typeof value === "string") {
    return <div className="py-4 px-5 text-[#4a453d]">{value}</div>;
  }

  const isFlatList = value.every((item) => typeof item === "string");

  if (isFlatList) {
    return (
      <ul className="py-4 px-5 text-[#4a453d] flex flex-col gap-1.5 list-disc list-inside">
        {value.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <div className="py-4 px-5 text-[#4a453d] flex flex-col gap-3">
      {value.map((group, i) => (
        <div key={i} className="flex flex-col gap-1.5">
          {group.heading && (
            <p className="font-bold text-[#26221e]">{group.heading}</p>
          )}
          <ul className="flex flex-col gap-1.5 list-disc list-inside">
            {group.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function TokuhouPage() {
  return (
    <>
      <PageHero eyebrow="LEGAL" title="特定商取引法" />
      <section className="w-full px-6 md:px-8 py-14">
        <div className="max-w-[700px] mx-auto bg-white border border-[#ece6dc] rounded-2xl overflow-hidden">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-1 sm:grid-cols-[140px_1fr] border-b border-[#ece6dc] last:border-b-0 text-sm"
            >
              <div className="bg-[#f7f3ee] py-3 px-5 font-bold text-[#26221e]">
                {label}
              </div>
              <RowValue value={value} />
            </div>
          ))}
        </div>
        <p className="max-w-[700px] mx-auto text-xs text-[#726b5e] mt-6 text-center">
          古物営業法に基づく表記　{company.antiqueLicense}
        </p>
      </section>
    </>
  );
}
