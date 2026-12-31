import Link from "next/link";
import Image from "next/image";
import TrackedLink from "@/components/TrackedLink";
import {
  labels,
  trustItems,
  priceTiers,
  bonusTiers,
  steps,
  voices,
  results,
  resultsSummary,
  faqs,
  company,
  campaign,
  firstTimeBonusTiers,
  boxBonus,
  minimumGuarantee,
  bonusStackingNote,
  bonusStackingNoteShort,
  storeVisit,
} from "@/data/site";
import {
  StoreIcon,
  StarRating,
} from "@/components/Icons";
import PriceSimulator from "@/components/PriceSimulator";
import ResultsSummary from "@/components/ResultsSummary";
import ResultsTable from "@/components/ResultsTable";
import BonusTiers from "@/components/BonusTiers";
import ReassurancePoints from "@/components/ReassurancePoints";
import { siteUrl } from "@/data/site";
import {
  isCampaignActive,
  getCampaignEndDateShort,
  getCurrentBonus,
  getBoxBonusMinCount,
} from "@/lib/campaign";

// キャンペーン有無はリクエスト時点の日付で判定する必要があるため、このページは
// 静的生成のまま固定化せず、短い間隔でISR再生成する。
export const revalidate = 60;

export default function Home() {
  const campaignActive = isCampaignActive();
  // 計算例の帯用。site.jsの金額文字列（"1,000円"等）を数値化して合算する。
  const exampleBonusTotal =
    Number(getCurrentBonus().replace(/[^0-9]/g, "")) +
    Number(boxBonus.amount.replace(/[^0-9]/g, ""));
  const [, addressRegion, addressLocality] =
    company.address.match(/^(.{2,3}[都道府県])(.+)$/) || [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    alternateName: company.legalName,
    url: siteUrl,
    telephone: company.phone,
    description:
      "エスワン・ムーディーズ・マドンナ・FALENOなどの人気レーベルを強化買取中のアダルトDVD・ブルーレイ買取専門店。",
    address: {
      "@type": "PostalAddress",
      streetAddress: addressLocality || company.address,
      addressRegion: addressRegion || undefined,
      postalCode: company.postalCode.replace("〒", ""),
      addressCountry: "JP",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: company.phone,
      contactType: "customer service",
      availableLanguage: "ja",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    },
    priceRange: "¥¥",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* HERO */}
      <section className="w-full text-white bg-[url('/hero-background-mobile.png')] md:bg-[url('/hero-background.png')] bg-cover bg-center bg-no-repeat">
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-8 pt-16 pb-14 flex flex-col items-center text-center gap-5">
          <div className="text-[13px] font-bold tracking-wide text-[#e8a97a] bg-[#e8a97a]/10 py-1.5 px-4 rounded-full">
            {company.antiqueLicense}
          </div>
          <Link
            href="/campaign"
            className="text-xs text-white/70 underline hover:text-white"
          >
            ※初回{campaignActive ? campaign.campaignBonus : campaign.normalBonus}プラスの詳細はこちら
          </Link>
          <h1 className="font-heading text-2xl sm:text-3xl md:text-[40px] leading-snug font-extrabold break-keep text-white">
            アダルトDVD・ブルーレイの
            <br />
            宅配買取なら高買屋
          </h1>
          <p className="text-[15px] leading-loose text-[#cfc6bc] max-w-[560px]">
            エスワン・ムーディーズ・マドンナ・FALENOなどの人気レーベルを強化買取中。査定は何本でも無料、個人情報は厳重に管理いたします。
          </p>
          <div className="flex gap-3.5 mt-2 flex-wrap justify-center">
            <TrackedLink
              href="/application"
              cta_location="hero"
              data-hero-cta
              className="bg-[#b3242b] text-white text-[15px] font-bold py-4 px-8 rounded-full hover:bg-[#8f1c22] transition-colors shadow-[0_8px_24px_rgba(179,36,43,0.35)]"
            >
              今すぐ無料査定を申し込む
            </TrackedLink>
            <Link
              href="/recycle"
              className="bg-transparent border border-white/35 text-white text-[15px] font-bold py-4 px-8 rounded-full hover:bg-white/10 transition-colors"
            >
              無料回収について
            </Link>
          </div>
          <ReassurancePoints colorClassName="text-white/75" />
          <a
            href="#price"
            className="text-xs text-white/70 hover:text-white underline"
          >
            買取価格の目安を見る ↓
          </a>

          <div className="w-full max-w-[880px] bg-white rounded-2xl p-8 md:p-10 mt-6 flex items-center gap-8 text-[#26221e] flex-wrap justify-center shadow-[0_16px_40px_rgba(179,36,43,0.15)] border-2 border-[#b3242b]/20">
            <div className="text-left shrink-0">
              <div className="text-[13px] font-bold text-[#b3242b]">
                新作（一部ジャンルを除く）
              </div>
              <div className="text-[15px] font-bold mt-1">
                発売2週間以内・完品
              </div>
            </div>
            <div className="hidden md:block w-px self-stretch bg-[#ece6dc]" />
            <div className="text-left">
              <div className="text-[13px] text-[#5c554d]">定価の</div>
              <div className="font-heading text-4xl sm:text-5xl md:text-[64px] font-extrabold text-[#b3242b] leading-none break-keep whitespace-nowrap">
                {priceTiers[0].rateMin}〜{priceTiers[0].rateMax}
                <span className="text-lg sm:text-xl md:text-3xl">%</span>買取
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mt-3 max-w-[720px]">
            {labels.map((label) => (
              <span
                key={label}
                className="bg-white/8 border border-white/18 text-[#efe8de] text-xs font-semibold py-1.5 px-3.5 rounded-full"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="w-full bg-white border-b border-[#ece6dc]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8 py-7 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {trustItems.map((item) => (
            <div key={item.title} className="text-center flex flex-col items-center gap-1.5">
              <Image
                src={item.image}
                alt=""
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />
              <div className="text-sm font-bold text-[#26221e]">
                {item.title}
              </div>
              <div className="text-xs text-[#726b5e]">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FIRST TIME CAMPAIGN */}
      <section className="w-full px-6 md:px-8 py-10">
        <div className="max-w-[1000px] mx-auto mb-3 flex flex-col gap-3">
          <div className="bg-[#b3242b] rounded-2xl px-5 py-3 flex items-center justify-center gap-2">
            <span
              aria-hidden="true"
              className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#ffe08a] text-[#b3242b] text-base sm:text-lg font-extrabold flex items-center justify-center leading-none"
            >
              ＋
            </span>
            <p className="text-white text-lg sm:text-xl font-extrabold whitespace-nowrap">
              査定額に<span className="text-[#ffe08a]">プラス</span>
            </p>
          </div>

          <div className="bg-[#f7f3ee] border border-[#ece6dc] rounded-2xl px-5 py-5 flex flex-col gap-4">
            <p className="text-xs sm:text-sm font-bold text-[#26221e] text-center md:text-left break-keep">
              ①と②は一緒にもらえます。足した金額が査定額に上乗せされます。
            </p>

            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 bg-white rounded-xl border border-[#ece6dc] px-4 py-3.5 flex flex-col gap-1">
                <p className="text-xs font-bold text-[#b3242b]">
                  ① 初めての方：本数でプラス
                </p>
                <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-sm text-[#26221e] break-keep">
                  <span>
                    {firstTimeBonusTiers.tier1.minCount}〜
                    {firstTimeBonusTiers.tier1.maxCount}本
                  </span>
                  <span className="font-extrabold text-xl text-[#b3242b]">
                    +{firstTimeBonusTiers.tier1.bonus}
                  </span>
                  <span className="text-[#9a9386]">／</span>
                  <span>{firstTimeBonusTiers.tier2.minCount}本以上</span>
                  <span className="font-extrabold text-xl text-[#b3242b]">
                    +{getCurrentBonus()}
                  </span>
                  {campaignActive && (
                    <span className="text-xs font-bold text-[#b3242b]">
                      （期間限定）
                    </span>
                  )}
                </p>
              </div>

              <div className="flex-1 bg-white rounded-xl border border-[#ece6dc] px-4 py-3.5 flex flex-col gap-1">
                <p className="text-xs font-bold text-[#b3242b]">
                  ② どなたでも：段ボールを自分で用意
                </p>
                <p className="flex items-baseline gap-1.5 text-sm text-[#26221e]">
                  <span className="font-extrabold text-xl text-[#b3242b]">
                    +{boxBonus.amount}
                  </span>
                </p>
                <p className="text-xs text-[#5c554d] break-keep">
                  {getBoxBonusMinCount()}点以上で、2回目以降の方も対象
                </p>
              </div>
            </div>

            <div className="bg-[#b3242b]/8 border border-[#b3242b]/15 rounded-xl px-4 py-2.5 text-center">
              <p className="text-xs sm:text-sm font-bold text-[#26221e] break-keep">
                例）初めてで12本・段ボールを自分で用意 →{" "}
                <span className="text-[#b3242b]">
                  +{exampleBonusTotal.toLocaleString("ja-JP")}円
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-[11px] text-[#9a9386] leading-relaxed break-keep">
                さらに初めての方は、{minimumGuarantee.minCount}
                本以上なら特典込みで最低{minimumGuarantee.amount}を保証（条件あり）
              </p>
              <p className="text-[11px] text-[#9a9386] leading-relaxed break-keep">
                ※①はお一人様1回　※本査定で買取できない商品は本数に含みません
                　※{bonusStackingNoteShort}
              </p>
              <p className="text-[11px] text-[#9a9386] leading-relaxed break-keep">
                ※①・最低保証の終了日は2027年2月28日まで。予告なく変更・終了する場合があります
                {"　"}
                <Link
                  href="/campaign"
                  className="underline hover:text-[#726b5e]"
                >
                  適用条件を見る →
                </Link>
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-[1000px] mx-auto bg-gradient-to-b from-[#b3242b] to-[#8f1c22] rounded-2xl p-6 flex flex-wrap items-center justify-center md:justify-between gap-4">
          <p className="text-white font-extrabold leading-snug break-keep text-center md:text-left">
            <span className="block text-base sm:text-lg">
              初めてのご利用で
            </span>
            <span className="block text-2xl sm:text-3xl md:text-4xl mt-1">
              {campaignActive ? (
                <>
                  査定額
                  <del className="text-white/55 decoration-2 ml-1">
                    +{campaign.normalBonus}
                  </del>
                  {" → "}
                  <span className="text-[#ffe08a]">
                    期間限定+{campaign.campaignBonus}
                  </span>
                </>
              ) : (
                <>査定額+{campaign.normalBonus}</>
              )}
            </span>
            <span className="block text-xs sm:text-sm font-semibold mt-1 text-white/80">
              （{firstTimeBonusTiers.tier2.minCount}本以上）
              {campaignActive && `　〜${getCampaignEndDateShort()}まで`}
            </span>
            <span className="block text-xs text-white/80 mt-1">
              {firstTimeBonusTiers.tier1.minCount}本からでもOK：{firstTimeBonusTiers.tier1.minCount}〜{firstTimeBonusTiers.tier1.maxCount}本 +{firstTimeBonusTiers.tier1.bonus}
            </span>
            <Link
              href="/campaign"
              className="text-xs text-white/75 underline hover:text-white mt-2 inline-block"
            >
              適用条件を見る →
            </Link>
          </p>
          <div className="relative w-40 h-40 md:w-[220px] md:h-[220px] shrink-0">
            <Image
              src="/campaign-icon.png"
              alt="初回キャンペーンのギフトイメージ"
              fill
              sizes="(min-width: 768px) 220px, 160px"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* PRICE TABLE */}
      <section id="price" className="w-full px-6 md:px-8 py-16">
        <div className="max-w-[1000px] mx-auto flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2.5">
            <div className="text-[13px] font-bold text-[#b3242b] tracking-wide">
              PRICE LIST
            </div>
            <h2 className="font-heading text-2xl md:text-[28px] text-[#26221e] font-bold">
              買取価格の目安
            </h2>
            <p className="text-[13px] text-[#726b5e]">
              状態・発売時期・レーベルにより査定額は変動します。まずは無料査定をご利用ください。
            </p>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden border border-[#ece6dc]">
            {/* md以上: テーブル表示 */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <caption className="sr-only">
                  アダルトDVD・ブルーレイの買取価格の目安
                </caption>
                <thead>
                  <tr className="bg-[#26221e] text-white text-[13px]">
                    <th scope="col" className="py-4 px-5 text-left font-bold">
                      状態・条件
                    </th>
                    <th scope="col" className="py-4 px-5 text-left font-bold">
                      対象商品
                    </th>
                    <th scope="col" className="py-4 px-5 text-right font-bold">
                      買取率
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {priceTiers.map((tier) => (
                    <tr key={tier.condition} className="border-t border-[#ece6dc]">
                      <th
                        scope="row"
                        className="py-4.5 px-5 text-left font-bold text-[#26221e]"
                      >
                        {tier.condition}
                      </th>
                      <td className="py-4.5 px-5 text-[#5c554d]">
                        {tier.target}
                      </td>
                      <td className="py-4.5 px-5 text-right font-extrabold text-[#b3242b] text-lg">
                        {tier.rate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* md未満: カード表示 */}
            <ul className="md:hidden divide-y divide-[#ece6dc]">
              {priceTiers.map((tier) => (
                <li key={tier.condition} className="p-5 flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-bold text-[#26221e] break-keep">
                      {tier.condition}
                    </span>
                    <span className="font-extrabold text-[#b3242b] text-xl text-right ml-auto whitespace-nowrap">
                      {tier.rate}
                    </span>
                  </div>
                  <span className="text-xs text-[#5c554d] break-keep">
                    {tier.target}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-1.5 text-center">
            <p className="text-xs text-[#726b5e]">
              ※査定は発売日・定価・状態を基準に行います（開封・未開封は問いません）。
            </p>
            <p className="text-xs text-[#726b5e]">
              ※ケースやジャケットがない「ディスクのみ」も買取可能です。コピー品・雑誌付録は対象外となります。
            </p>
            <p className="text-sm font-bold text-[#26221e]">
              送料無料・査定無料・段ボール無料でご利用いただけます。
            </p>
          </div>
        </div>
      </section>

      {/* BONUS TIERS */}
      <section className="w-full px-6 md:px-8 py-16 bg-white border-t border-[#ece6dc]">
        <div className="max-w-[1000px] mx-auto flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2.5">
            <div className="text-[13px] font-bold text-[#b3242b] tracking-wide">
              BONUS
            </div>
            <h2 className="font-heading text-2xl md:text-[28px] text-[#26221e] font-bold">
              まとめて売るとお得
            </h2>
            <p className="text-[13px] text-[#726b5e]">
              本数に応じて買取金額にボーナスが加算されます。
            </p>
          </div>
          <BonusTiers aRank={bonusTiers.aRank} bRank={bonusTiers.bRank} />
          <p className="text-xs text-[#726b5e] text-center">
            ※2枚組・3枚組などのセット商品は、点数に関わらず1点としてカウントします。
          </p>
          <p className="text-xs text-[#726b5e] text-center">
            ※一部ジャンルの作品はまとめ買いボーナスの対象外です（本数にも含みません）。
          </p>
          <p className="text-xs text-[#726b5e] text-center">
            ※{bonusStackingNote}
          </p>
        </div>
      </section>

      {/* PRICE SIMULATOR */}
      <section id="simulator" className="w-full px-6 md:px-8 py-16 bg-[#f7f3ee]">
        <div className="max-w-[700px] mx-auto flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2.5">
            <div className="text-[13px] font-bold text-[#b3242b] tracking-wide">
              SIMULATOR
            </div>
            <h2 className="font-heading text-2xl md:text-[28px] text-[#26221e] font-bold">
              買取価格シミュレーター
            </h2>
            <p className="text-[13px] text-[#726b5e]">
              状態ごとの本数を入力するだけで、概算の買取金額をすぐに確認できます。
            </p>
          </div>
          <PriceSimulator />
        </div>
      </section>

      {/* FLOW */}
      <section id="flow" className="w-full px-6 md:px-8 py-16 bg-white border-t border-[#ece6dc]">
        <div className="max-w-[1000px] mx-auto flex flex-col gap-10">
          <div className="text-center flex flex-col gap-2.5">
            <div className="text-[13px] font-bold text-[#b3242b] tracking-wide">
              HOW IT WORKS
            </div>
            <h2 className="font-heading text-2xl md:text-[28px] text-[#26221e] font-bold">
              ご利用の流れ
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="flex flex-col bg-[#f7f3ee] rounded-2xl overflow-hidden"
              >
                <div className="relative w-full h-48 sm:h-56 md:hidden">
                  <Image
                    src={`/flow-step${step.num}-wide.png`}
                    alt={`ステップ${step.num}：${step.title}`}
                    fill
                    sizes="100vw"
                    className="object-cover object-left"
                  />
                </div>
                <div className="relative w-full hidden md:block md:aspect-[1122/1402]">
                  <Image
                    src={`/flow-step${step.num}.png`}
                    alt={`ステップ${step.num}：${step.title}`}
                    fill
                    sizes="33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-3 p-7">
                  <div className="w-7 h-7 rounded-full bg-[#b3242b] text-white flex items-center justify-center font-extrabold text-xs">
                    {step.num}
                  </div>
                  <div className="text-base font-bold text-[#26221e]">
                    {step.title}
                  </div>
                  <div className="text-[13px] leading-loose text-[#5c554d]">
                    {step.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORE VISIT */}
      {storeVisit.available && (
        <section className="w-full px-6 md:px-8 py-16 bg-[#26221e]">
          <div className="max-w-[1000px] mx-auto grid md:grid-cols-2 gap-8 md:gap-10 items-center">
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/store-front.jpg"
                alt="パラダイスBOX仙台店 外観"
                width={1200}
                height={558}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col gap-3 text-white">
              <div className="flex items-center gap-2 text-xs font-bold text-[#e8a97a]">
                <StoreIcon className="w-4 h-4" />
                来店買取もOK
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold break-keep">
                仙台近郊の方は
                <br />
                店舗への直接持ち込みも可能です
              </h2>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-1">
                {["予約不要", "24時間持ち込みOK", "その場で現金払い"].map((h) => (
                  <span
                    key={h}
                    className="text-base sm:text-lg font-extrabold text-[#e8a97a]"
                  >
                    {h}
                  </span>
                ))}
              </div>
              <div className="text-[13px] text-[#cfc6bc]">
                {company.address}
              </div>
              <a
                href={`tel:${company.phoneTel}`}
                className="mt-2 self-start bg-white text-[#26221e] text-sm font-bold py-3.5 px-6 rounded-full hover:bg-[#f7f3ee] whitespace-nowrap"
              >
                {company.phone}に電話する
              </a>
            </div>
          </div>
        </section>
      )}

      {/* VOICE */}
      <section id="voice" className="w-full px-6 md:px-8 py-16">
        <div className="max-w-[1000px] mx-auto flex flex-col gap-10">
          <div className="text-center flex flex-col gap-2.5">
            <div className="text-[13px] font-bold text-[#b3242b] tracking-wide">
              VOICE
            </div>
            <h2 className="font-heading text-2xl md:text-[28px] text-[#26221e] font-bold">
              利用者の声
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {voices.map((voice) => (
              <div
                key={voice.name}
                className="bg-white rounded-2xl p-6 flex flex-col gap-3 border border-[#ece6dc]"
              >
                <div className="text-[#e8a97a]">
                  <StarRating className="w-4 h-4" />
                </div>
                <div className="text-[13px] leading-loose text-[#4a453d]">
                  {voice.text}
                </div>
                <div className="text-xs text-[#726b5e] font-bold">
                  {voice.name}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/user-voice"
              className="text-sm font-bold text-[#b3242b] hover:underline"
            >
              利用者の声をもっと見る →
            </Link>
            <a
              href={company.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-[#5c554d] hover:text-[#b3242b] hover:underline"
            >
              Googleの口コミを見る ↗
            </a>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section id="results" className="w-full px-6 md:px-8 py-16 bg-white border-t border-[#ece6dc]">
        <div className="max-w-[800px] mx-auto flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2.5">
            <div className="text-[13px] font-bold text-[#b3242b] tracking-wide">
              RESULTS
            </div>
            <h2 className="font-heading text-2xl md:text-[28px] text-[#26221e] font-bold">
              買取実績
            </h2>
            <p className="text-[13px] text-[#726b5e]">
              直近の買取実績を一部ご紹介します。
            </p>
          </div>
          <ResultsSummary
            totalCount={resultsSummary.totalCount}
            totalAmount={resultsSummary.totalAmount}
          />
          <ResultsTable items={results.slice(0, 5)} />
          <div className="text-center">
            <Link
              href="/results"
              className="text-sm font-bold text-[#b3242b] hover:underline"
            >
              買取実績をもっと見る →
            </Link>
          </div>
        </div>
      </section>

      {/* RECYCLE BANNER */}
      <section className="w-full px-6 md:px-8 py-14 bg-[#f7f3ee]">
        <div className="max-w-[900px] mx-auto flex items-center justify-between gap-8 flex-wrap sm:flex-nowrap">
          <div className="flex flex-col gap-2 flex-1 min-w-[220px]">
            <div className="text-xs font-bold text-[#b3242b]">
              身分証不要
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-[#26221e] break-keep">
              売るほどでもないDVDは
              <br className="sm:hidden" />
              無料回収します
            </div>
            <div className="text-[13px] text-[#5c554d]">
              段ボール5箱まで無料提供・送料無料・何点でもOK
            </div>
            <Link
              href="/recycle"
              className="bg-[#b3242b] text-white text-sm font-bold py-3.5 px-6 rounded-full shrink-0 hover:bg-[#8f1c22] transition-colors self-start mt-1"
            >
              無料回収を申し込む
            </Link>
          </div>
          <div className="w-28 h-[75px] sm:w-40 sm:h-[107px] md:w-48 md:h-32 shrink-0 mx-auto sm:mx-0">
            <Image
              src="/recycle-illustration.svg"
              alt=""
              width={300}
              height={200}
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="w-full px-6 md:px-8 py-16 bg-white">
        <div className="max-w-[800px] mx-auto flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2.5">
            <div className="text-[13px] font-bold text-[#b3242b] tracking-wide">
              FAQ
            </div>
            <h2 className="font-heading text-2xl md:text-[28px] text-[#26221e] font-bold">
              よくある質問
            </h2>
          </div>
          <div className="flex flex-col gap-3.5">
            {faqs.slice(0, 4).map((faq) => (
              <div
                key={faq.q}
                className="border border-[#ece6dc] rounded-xl py-5 px-6 flex flex-col gap-2"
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
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/faq"
              className="text-sm font-bold text-[#b3242b] hover:underline"
            >
              よくある質問をもっと見る →
            </Link>
            <Link
              href="/column"
              className="text-sm font-bold text-[#5c554d] hover:text-[#b3242b] hover:underline"
            >
              買取コラムを見る →
            </Link>
            <Link
              href="/column/adult-dvd-kaitori-takaku-uru"
              className="text-sm font-bold text-[#5c554d] hover:text-[#b3242b] hover:underline"
            >
              アダルトDVDはどこで売る？買取方法を比較 →
            </Link>
          </div>
        </div>
      </section>

      {/* APPLY CTA */}
      <section
        id="apply"
        className="w-full px-6 md:px-8 py-16 bg-gradient-to-b from-[#b3242b] to-[#8f1c22]"
      >
        <div className="max-w-[700px] mx-auto text-center flex flex-col items-center gap-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white break-keep">
            まずは無料査定から
            <br className="sm:hidden" />
            お気軽にどうぞ
          </h2>
          <p className="text-[13px] text-white/85">
            5本以上から買取可能・査定は何度でも無料・お申し込みから最短当日でご連絡
          </p>
          <TrackedLink
            href="/application"
            cta_location="hero_bottom"
            className="bg-white text-[#b3242b] text-base font-extrabold py-4.5 px-11 rounded-full hover:bg-[#f7f3ee] transition-colors"
          >
            買取申込フォームへ進む
          </TrackedLink>
          <ReassurancePoints colorClassName="text-white/75" />
          <a
            href={`tel:${company.phoneTel}`}
            className="text-[13px] text-white/85 hover:text-white underline decoration-white/40"
          >
            お電話でのお申込みは {company.phone}（{company.phoneHours}）
          </a>
          <p className="text-[13px] text-white/85">
            フォームからのお申込みは{company.formHours}受付（査定結果・お問い合わせへのご返信は{company.replyHours}）
          </p>
        </div>
      </section>
    </>
  );
}
