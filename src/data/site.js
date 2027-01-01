// Vercelの標準ドメインを暫定利用。独自ドメインが決まったら
// NEXT_PUBLIC_SITE_URL 環境変数で上書きしてください。
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kaitoriya-site.vercel.app";

// OGP/Twitterカード用の既定画像。src/app/opengraph-image.js で動的生成される
// 1200x630のブランド画像（ロゴ・サイト名・タグライン入り）を参照する。
export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
};

export const company = {
  name: "高買屋",
  legalName: "有限会社 萬屋カンパニー",
  founded: "1988年（昭和63年）6月",
  representative: "守屋 貴博",
  postalCode: "〒981-3111",
  address: "宮城県仙台市泉区松森字坂下1-1",
  shipTo: "高買屋（パラダイスＢＯＸ仙台店内）",
  phone: "022-343-1588",
  phoneTel: "0223431588",
  phoneHours: "9時〜18時",
  formHours: "24時間",
  replyHours: "9時〜18時",
  email: "pbkaitori@gmail.com",
  businessDesc: "本・DVD・雑貨の販売",
  parentSite: "https://www.paradise-box.com/",
  antiqueLicense: "宮城県公安委員会許可第221240000756号",
  bank: "七十七銀行より指定の口座へお振込み",
  googleReviewUrl: "https://maps.app.goo.gl/D1C2TE1gmSmiPqrY9",
};

export const storeVisit = {
  available: true,
  note: "予約不要・24時間持ち込みOK。査定額はその場で現金にてお支払いします。",
};

// 銀行振込・PayPay受け取りの条件。値を変更する場合はFAQ・利用規約・特定商取引法ページの記載も揃えて確認してください。
export const payoutOptions = {
  bankFee: "300円",
  paypayBonus: "300円",
};

// 期間限定キャンペーン設定。activeがtrueの間、startDate〜endDate（日本時間、
// 各日の0:00〜23:59:59）の期間内だけ、通常のnormalBonusの代わりにcampaignBonusを
// 表示する。期間判定はsrc/lib/campaign.jsのisCampaignActive()で行う。
export const campaign = {
  active: true,
  normalBonus: "1,000円",
  campaignBonus: "1,500円",
  startDate: "2026-10-05",
  endDate: "2026-11-02",
};

// 初回ご利用特典の本数区分。終了日は2027年2月28日まで（表示文言側で管理。この
// オブジェクト自体に期限フィールドはない）。tier2の金額は通常時campaign.normalBonus、
// キャンペーン中（campaign参照）はcampaignBonus。
export const firstTimeBonusTiers = {
  tier1: { minCount: 5, maxCount: 9, bonus: "500円" },
  tier2: { minCount: 10 },
};

// 当初2026-10-24〜2026-12-31の期間限定で、初回ご利用特典の対象を5本から拡大し（tier1追加）、
// 段ボール自前用意特典の対象本数も10本以上→5本以上に引き下げる想定だったが、いずれも
// 期限を設けず継続することが決定した。src/lib/campaign.jsのgetBoxBonusMinCount()は
// この値を参照しなくなっている（isNewBonusConditionsActive()は他に呼び出し箇所がない）。
export const newBonusConditions = {
  startDate: "2026-10-24",
  endDate: "2026-12-31",
};

// 段ボール自前用意特典。期限を設けず、newMinCount（5本以上）で継続する
//（src/lib/campaign.jsのgetBoxBonusMinCount()参照）。oldMinCountは現在未使用。
export const boxBonus = {
  amount: "300円",
  newMinCount: 5,
  oldMinCount: 10,
};

// 初めてのご利用で買取対象商品がminCount本以上の場合の、特典を含めた買取金額の最低保証。
// 査定額＋適用される特典（初めてのご利用特典または数量ボーナスのうち金額の高いほう。
// 両者は併用不可）の合計がamountに満たない場合のみamountまで引き上げる（特典に加えて
// さらに上乗せするものではない）。終了日は2027年2月28日まで（表示文言側で管理。
// このオブジェクト自体に期限フィールドはない）。
export const minimumGuarantee = {
  amount: "1,000円",
  minCount: 5,
};

// 初めてのご利用特典と数量ボーナスは併用不可で、該当する方は金額の高いほうのみが
// 適用される旨の注意書き。FAQ・/campaign・特商法・利用規約・トップで共通利用する。
export const bonusStackingNote =
  "初めてのご利用特典とまとめ買いボーナスは併用できません。初めてのご利用の方は、どちらか金額の高いほうが適用されます。";

// bonusStackingNoteと同じ内容の短縮版。トップの特典エリアなど表示スペースが
// 限られる箇所向け。内容を変える場合はbonusStackingNoteとあわせて確認すること。
export const bonusStackingNoteShort =
  "①はまとめ買いボーナスとは併用不可（高いほうを適用）";

export const nav = [
  { href: "/#price", label: "買取価格表" },
  { href: "/recycle", label: "DVD無料回収" },
  { href: "/#flow", label: "ご利用の流れ" },
  { href: "/user-voice", label: "利用者の声" },
  { href: "/faq", label: "よくある質問" },
];

export const footerLinks = [
  { href: "/about", label: "会社概要" },
  { href: "/results", label: "買取実績" },
  { href: "/column", label: "買取コラム" },
  { href: "/terms-of-use", label: "利用規約" },
  { href: "/tokuhou", label: "特定商取引法" },
  { href: "/privacy-policy", label: "プライバシーポリシー" },
];

export const labels = [
  "エスワン", "ムーディーズ", "マドンナ", "FALENO", "アイポケ",
  "アタッカーズ", "プレミアム", "フィッチ", "ワンズ",
];

export const trustItems = [
  { image: "/icon-shipping-box.png", title: "送料無料", desc: "全国一律（離島等除く）" },
  { image: "/icon-appraisal.png", title: "査定無料", desc: "何本でも0円で査定" },
  { image: "/icon-box-supply.png", title: "段ボール無料", desc: "5箱まで無料提供" },
  { image: "/icon-privacy-lock.png", title: "個人情報厳重管理", desc: "梱包は中身が見えない配慮" },
  { image: "/icon-since1988.svg", title: `創業${company.founded.match(/^\d+年/)[0]}`, desc: "古物商許可の老舗店舗" },
  { image: "/icon-storefront.svg", title: "実店舗運営", desc: "パラダイスＢＯＸ仙台店" },
];

export const priceTiers = [
  {
    condition: "発売2週間以内・完品",
    target: "最新作の保証価格（一部ジャンルを除く）",
    rate: "45〜50%",
    rateMin: 45,
    rateMax: 50,
  },
  {
    condition: "発売1ヶ月以内・完品",
    target: "通常の新作",
    rate: "25〜30%",
    rateMin: 25,
    rateMax: 30,
  },
  {
    condition: "発売3ヶ月以内・完品",
    target: "準新作",
    rate: "15〜20%",
    rateMin: 15,
    rateMax: 20,
  },
  {
    condition: "発売4ヶ月〜1年以内・完品",
    target: "通常作品",
    rate: "10〜12%",
    rateMin: 10,
    rateMax: 12,
  },
  {
    condition: "発売1年以上・完品",
    target: "旧作",
    rate: "3〜8%",
    rateMin: 3,
    rateMax: 8,
  },
  {
    condition: "イメージDVD・BD（完品）",
    target: "グラビア・イメージビデオ含む",
    rate: "定価の10%",
    rateMin: 10,
    rateMax: 10,
    // この区分はシミュレーター共通の仮定価(AVG_PRICE_LOW/HIGH)を使わず、
    // 1本あたりの定価をユーザーに直接入力してもらう。
    requiresUnitPrice: true,
  },
  {
    condition: "ディスクのみ・状態不良",
    target: "ケース/ジャケットなし、破れ、レンタル落ち等",
    rate: "個別査定(定額)",
    rateMin: null,
    rateMax: null,
  },
];

// シミュレーター用の仮の定価幅（1本あたり）。商品ごとの正確な定価データがないための概算値。
// 概算の下限はAVG_PRICE_LOW×買取率下限、上限はAVG_PRICE_HIGH×買取率上限で算出する。
export const AVG_PRICE_LOW = 3180;
export const AVG_PRICE_HIGH = 4180;

// 数量ボーナス。Aランクは新作系、Bランクは旧作・ディスクのみが対象。
export const bonusTiers = {
  aRank: {
    label: "発売2週間以内・保証価格 / 発売1ヶ月以内・完品が対象",
    tiers: [
      { count: "10本以上", bonus: "+1,500円" },
      { count: "30本以上", bonus: "+3,000円" },
      { count: "50本以上", bonus: "+6,000円" },
      { count: "100本以上", bonus: "個別見積り(お問い合わせ)" },
    ],
  },
  bRank: {
    label: "発売1年以上・完品 / ディスクのみ・状態不良が対象",
    tiers: [
      { count: "30本以上", bonus: "+300円" },
      { count: "50本以上", bonus: "+800円" },
      { count: "100本以上", bonus: "+2,000円" },
    ],
  },
};

export const steps = [
  { num: "1", title: "お申し込み", desc: "フォームから「スピード買取」または「仮査定申請」を選び、お客様情報と商品情報をご入力ください。スピード買取は、ご本人様の顔写真と身分証明書の写真を同時にご提出いただきます。仮査定申請は申込み時の提出は不要で、仮査定にご納得いただいた後の発送手続き時（発送確定フォーム）に、身分証明書の写真のみをご提出いただきます（顔写真は不要です）。" },
  { num: "2", title: "梱包・発送", desc: "無料の段ボールに詰めて発送するだけ。着払いで送料もかかりません。" },
  {
    num: "3",
    title: "査定・お振込み",
    desc: `店舗到着後、最短翌日にお振込みいたします。銀行振込（振込手数料${payoutOptions.bankFee}）とPayPay受け取り（${payoutOptions.paypayBonus}プラス）からお選びいただけます。`,
  },
];

export const voices = [
  { text: "思っていたより高く買い取ってもらえました。段ボールが無料なのも助かりました。", name: "仙台市 30代男性" },
  { text: "身分証を出さずに処分できるプランがあり安心して利用できました。", name: "東京都 40代男性" },
  { text: "査定から入金までのスピードが早く、対応も丁寧でした。", name: "大阪府 20代男性" },
];

// サンプルデータ。実際の買取実績が取れ次第、この配列を差し替えてください。
export const results = [
  { date: "09/20", prefecture: "宮城県", category: "アダルトDVD（人気レーベル）", count: "45点", amount: "32,400円" },
  { date: "09/18", prefecture: "東京都", category: "アダルトDVD・ブルーレイ", count: "120点", amount: "68,500円" },
  { date: "09/15", prefecture: "大阪府", category: "アダルトDVD", count: "8点", amount: "5,200円" },
  { date: "09/12", prefecture: "北海道", category: "アダルトDVD・ブルーレイ", count: "60点", amount: "41,000円" },
  { date: "09/08", prefecture: "福岡県", category: "アダルトDVD", count: "15点", amount: "9,800円" },
  { date: "09/05", prefecture: "愛知県", category: "アダルトDVD（人気レーベル）", count: "30点", amount: "21,600円" },
  { date: "09/02", prefecture: "神奈川県", category: "アダルトDVD・ブルーレイ", count: "95点", amount: "54,300円" },
  { date: "08/29", prefecture: "埼玉県", category: "アダルトDVD", count: "12点", amount: "7,400円" },
  { date: "08/25", prefecture: "千葉県", category: "アダルトDVD・ブルーレイ", count: "200点", amount: "118,000円" },
  { date: "08/20", prefecture: "兵庫県", category: "アダルトコミック", count: "25点", amount: "6,800円" },
];

// 累計サマリー用のサンプルデータ。実績が増え次第、実際の集計値に差し替えてください。
export const resultsSummary = {
  totalCount: "12,480点",
  totalAmount: "8,240,000円",
};

// 買取コラム。記事本文は src/app/column/[slug]/page.js に実装します。
export const columns = [
  {
    slug: "karisatei-speed-kaitori-chigai",
    title: "仮査定とスピード買取の違い｜DVD・ブルーレイ宅配買取の選び方",
    excerpt:
      "高買屋の「仮査定」と「スピード買取」の違いを表で比べます。先に金額の目安を知りたい方は仮査定、早く受け取りたい方はスピード買取。身分証を出すタイミングや入金までの流れも説明します。",
    date: "2027-01-01",
    lastModified: "2027-01-01",
  },
  {
    slug: "dvd-takuhai-kaitori-flow",
    title: "はじめてのDVD・ブルーレイ宅配買取の流れ｜5本から・初回特典あり",
    excerpt:
      "DVD・ブルーレイを宅配で売る流れを、申込みから入金まで4つのステップで説明します。5本から申込みOK。初めての方は本数に応じた特典があります。",
    date: "2026-12-05",
  },
  {
    slug: "label-souba",
    title: "レーベル別の買取相場",
    excerpt:
      "エスワン・ムーディーズ・マドンナ・FALENOなど人気レーベルの買取相場の傾向と、高く売れやすい条件を解説します。",
    date: "2026-09-21",
  },
  {
    slug: "adult-dvd-kaitori-takaku-uru",
    title: "アダルトDVDはどこで売るのが正解？買取方法4つを比較",
    excerpt:
      "アダルトDVD・Blu-rayはどこで売るのが良いか迷っている方へ。フリマ・オークション・リサイクル店・宅配買取専門店の違いを比較し、送料・査定無料で売れる方法まで買取専門店が解説します。",
    date: "2026-10-06",
    // sitemap.js 用の固定更新日。未指定の場合はリクエスト時点の日付が使われる。
    lastModified: "2026-10-06",
  },
];

export const faqs = [
  {
    q: "どのようなDVDを買取していますか？",
    a: "一般的に流通しているアダルトDVDを買取しております。店舗、ネットどこで買ったものでも対象です。レンタル落ちやディスクのみでも買取可能！そのほかアダルトコミックも買取させて頂いてます。イメージDVD・ブルーレイ（グラビア等）も買取対象です。",
  },
  {
    q: "買取をする際に必要なものは何ですか？",
    a: "スピード買取は、申込み時にご本人様の顔写真と、身分証明書（運転免許証、健康保険証、マイナンバーカードなど）の写真が必要です。仮査定申請は申込み時の提出は不要で、仮査定にご納得いただいた後の発送確定フォームで身分証明書の写真のみご提出いただきます（顔写真は不要です）。身分証明書は、真上からではなく少し斜めにしてカードの厚みが写るように撮影してください（平面的なコピーと区別するためです）。いずれもフォームからそのままご提出いただけますので、書類の郵送は不要です。",
  },
  {
    q: "査定にお金はかかりますか？",
    a: "買取査定は何本でも無料です。仮査定を知りたいだけでも査定は無料ですのでご気軽にお申し込みください。",
  },
  {
    q: "何点から買取可能ですか？",
    a: "スピード買取は、アダルトDVD・ブルーレイ（イメージDVD・BD含む）「5本以上」から買取可能です。仮査定申請は、DVD・ブルーレイ（イメージDVD・BD含む）5本以上のほか、アダルトコミックのみの場合は10冊以上からお申し込みいただけます（コミックのみでのお申し込みは仮査定申請をご利用ください）。",
  },
  {
    q: "査定基準はどのように決まりますか？",
    a: "DVDの発売日、状態、などを基準に査定いたします。傷や汚れがある場合、買取価格が下がることがあります。",
  },
  {
    q: "事前に仮査定はできますか？",
    a: "はい、できます。当社は「スピード買取（仮査定なし）」と「仮査定申請（仮査定あり）」からお選び頂けます。どちらを選んでも査定額の変動はございませんのでお急ぎの方は「スピード買取（仮査定なし）」がおすすめです。",
  },
  {
    q: "査定後にキャンセルできますか？",
    a: "はい、できます。仮査定申請の査定額にご満足いただけない場合はキャンセル可能です。しかし店舗へ郵送後の場合、キャンセルは可能ですが、返送料はお客様負担となりますので予めご了承ください。",
  },
  {
    q: "仮査定はどれぐらいの時間がかかりますか？",
    a: `お問い合わせから最短当日〜2日程度で仮査定のご連絡をいたします。（ご連絡は${company.replyHours}です。お申込みは${company.formHours}受け付けています）`,
  },
  {
    q: "ケースやジャケットがない場合でも買取可能ですか？",
    a: "ケースやジャケットがないDVDは「ディスクのみ」として買取致しております。ただディスクのみは雑誌の付録、コピー品は買取対象外となります。",
  },
  {
    q: "査定結果のメールが届きません。",
    a: "登録のメールアドレスが間違えている、迷惑メール設定・指定受信設定がされている場合が考えられます。docomo/au/softbankなどのメールアドレスは、設定を行わないとメールが受信できません。",
  },
  {
    q: "一点ずつの査定明細は確認できますか？",
    a: "査定額は、発売時期などの区分ごとの点数・金額の内訳と合計でご案内いたします。タイトルごとの一点ずつの明細はご案内いたしておりません。",
  },
  {
    q: "DVDを送る段ボールがありません。",
    a: `お申し込みの際に段ボールの有無をご記入ください。高買屋では「5箱まで無料」で発送用の段ボールをお送りいたします。お客様が段ボールをご用意して頂くと査定額にプラス${boxBonus.amount}上乗せいたします（ディスクのみ・レンタル品等を除く${boxBonus.newMinCount}点以上の場合、どんな段ボールでもOK。セット商品は点数に関わらず1点としてカウントします。2回目以降の方も対象です。終了日は未定で、予告なく変更・終了する場合があります）。`,
  },
  {
    q: "どんな商品が高く売れますか。",
    a: "発売2週間以内・完品の最新作は、定価の45%〜50%の保証価格で買取いたします（一部ジャンルを除く）。発売時期が新しいものほど買取価格が高くなります。その他キャンペーンも実施しておりますのでご確認ください。",
  },
  {
    q: "大量のDVD買取でも大丈夫ですか？",
    a: "法人様、個人様の大量買取も承っております。梱包や発送などもご相談にのりますので、DVD無料回収ページよりお気軽にお問合せください。",
  },
  {
    q: "お支払い方法を選べますか？",
    a: "銀行振込とPayPay受け取りからお選びいただけます。銀行振込は振込手数料300円を買取金額から差し引きます。PayPay受取は手数料がかからず、さらに300円プラスしてお支払いします。（2026年12月29日以降のお申込みから）",
  },
  {
    q: "初めてのご利用特典とは、どのようなキャンペーンですか？",
    a: `当社を初めてご利用いただく方（お一人様1回限り）が対象です。${firstTimeBonusTiers.tier1.minCount}〜${firstTimeBonusTiers.tier1.maxCount}本で査定額に${firstTimeBonusTiers.tier1.bonus}、${firstTimeBonusTiers.tier2.minCount}本以上で${campaign.normalBonus}を上乗せいたします。ディスクのみ・レンタル落ち品は対象外です。セット商品（2枚組・3枚組等）は点数に関わらず1点としてカウントします。詳しい条件はキャンペーンページをご確認ください。`,
  },
  {
    q: "少ない本数でも特典はありますか？",
    a: `はい。初めてご利用の方は${firstTimeBonusTiers.tier1.minCount}本から特典の対象です。${firstTimeBonusTiers.tier1.minCount}〜${firstTimeBonusTiers.tier1.maxCount}本で+${firstTimeBonusTiers.tier1.bonus}、${firstTimeBonusTiers.tier2.minCount}本以上で+${campaign.normalBonus}です。ディスクのみ・レンタル落ち品は対象外、セット商品は点数に関わらず1点としてカウントします。お一人様1回限り、本査定で買取できない商品は本数に含みません。終了日は2027年2月28日までで、予告なく変更・終了する場合があります。`,
  },
  {
    q: "査定額が低くても最低金額は保証されますか？",
    a: `はい。初めてご利用の方が買取対象商品${minimumGuarantee.minCount}本以上をご発送いただいた場合、特典を含めた買取金額が最低${minimumGuarantee.amount}になるよう保証いたします（査定額と、適用される特典（初めてのご利用特典またはまとめ買いボーナスのうち金額の高いほう）の合計が${minimumGuarantee.amount}に満たない場合のみ${minimumGuarantee.amount}まで引き上げる保証で、特典に加えてさらに上乗せするものではありません）。銀行振込で振込手数料（${payoutOptions.bankFee}）を差し引いた後でも、この保証額を下回りません。お一人様1回限り、査定できない商品（コピー品・状態不良など）は本数に含みません。買取対象商品が${minimumGuarantee.minCount}本未満になった場合は対象外です。終了日は2027年2月28日までで、予告なく変更・終了する場合があります。`,
  },
  {
    q: "まとめ買いボーナスと初めてのご利用特典は併用できますか？",
    a: bonusStackingNote,
  },
  {
    q: "セット商品は何点として数えますか？",
    a: "2枚組・3枚組などのセット商品は、含まれるディスクの枚数に関わらず「1点」としてカウントいたします。初回利用キャンペーン、段ボール自前用意特典、まとめ買いボーナス（まとめて売るとお得）の対象点数は、いずれもこの数え方で判定いたします。",
  },
  {
    q: "イメージDVD・ブルーレイ（グラビア等）も買い取ってもらえますか？",
    a: "はい、買い取ります。定価の10%で査定します。状態や内容により、金額が変わる場合があります。",
  },
  {
    q: "同じ商品を何本か売る場合、査定額はどうなりますか？",
    a: "同じ商品の2本目以降は半額で査定します。DVDとブルーレイは別の商品として数え、同じタイトルの限定版と通常版は同じ商品として数えます。",
  },
];
