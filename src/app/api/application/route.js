// 買取申込フォーム（スピード買取・仮査定申請）の送信を処理するAPI Route。
//
// 重要: ジャケット画像等の添付ファイルは一切ディスク・DBに保存しません。
// リクエストで受け取ったファイルはメモリ上でBase64化してメール送信APIに渡すだけで、
// この関数の処理が終わると同時に（明示的な削除処理なしに）メモリから解放されます。

import { company, boxBonus } from "@/data/site";
import { getBoxBonusMinCount } from "@/lib/campaign";
import { verifyTurnstile } from "@/lib/turnstile";
import { sanitizeForEmail } from "@/lib/sanitizeText";

export const runtime = "nodejs";

// Vercelのサーバーレス関数はリクエストボディが約4.5MBを超えると
// プラットフォーム側で413 (FUNCTION_PAYLOAD_TOO_LARGE) として弾かれ、
// こちらのエラーハンドリングより先に失敗する。そのため、ここでの上限は
// Vercelの壁より手前（約4MB）に設定し、分かりやすい日本語エラーを
// 先に返せるようにする。クライアント側（ApplicationForm.js）で画像を
// 圧縮してから送信する前提の値。
const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB（1枚あたり）
const ALLOWED_TYPES = ["image/jpeg", "image/png"];
const TO_EMAIL = "pbkaitori@gmail.com";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;
// スパム対策の「時間トラップ」。フロントエンドの判定だけに頼らず、
// サーバー側でもフォーム表示時刻からの経過時間を検証する。
const MIN_ELAPSED_MS = 3000;
// 商品画像（仮査定）の枚数上限。大量添付によるサーバー負荷・Resendへの
// 巨大ペイロード送信を防ぐための上限。
const MAX_IMAGE_COUNT = 20;
// 添付ファイル（商品画像＋本人確認書類等）の合計サイズ上限。約4MB。
const MAX_TOTAL_IMAGE_SIZE = 4 * 1024 * 1024; // 4MB

function courseLabel(course) {
  return course === "provisional"
    ? "仮査定申請（仮査定あり）"
    : "スピード買取（仮査定なし）";
}

export async function POST(request) {
  let formData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(
      { success: false, error: "リクエストの形式が正しくありません。" },
      { status: 400 }
    );
  }

  // スパム対策用ハニーポット。人間には見えない項目が埋まっていたら
  // 成功したふりをして黙って処理を打ち切る（bot に判定材料を与えない）。
  if (formData.get("botcheck")) {
    return Response.json({ success: true });
  }

  // スパム対策の時間トラップ。フォームが表示されてからの経過時間が
  // 短すぎる場合はbotによる自動送信とみなしてブロックする。
  const formLoadedAt = Number(formData.get("form_loaded_at"));
  if (!formLoadedAt || Date.now() - formLoadedAt < MIN_ELAPSED_MS) {
    return Response.json(
      { success: false, error: "送信に失敗しました。もう一度お試しください。" },
      { status: 400 }
    );
  }

  // Cloudflare Turnstileの検証。TURNSTILE_SECRET_KEY未設定（ローカル開発等）の場合は
  // src/lib/turnstile.js側でスキップされる。
  const forwardedFor = request.headers.get("x-forwarded-for");
  const remoteIp = forwardedFor ? forwardedFor.split(",")[0].trim() : undefined;
  const turnstileResult = await verifyTurnstile(
    formData.get("cf-turnstile-response"),
    remoteIp
  );
  if (!turnstileResult.ok) {
    const isServiceIssue =
      turnstileResult.reason === "service-error" ||
      turnstileResult.reason === "network-error";
    return Response.json(
      {
        success: false,
        error: isServiceIssue
          ? "確認処理が混み合っています。時間をおいて再度お試しください。"
          : "確認がうまくいきませんでした。もう一度、確認のチェックが終わってから、送信してください。",
      },
      { status: 400 }
    );
  }

  // メール本文に差し込む値はすべてsanitizeForEmailを通し、改行・制御文字による
  // テンプレート偽装（偽の追加行の挿入）を防ぐ。
  const course = formData.get("course") === "provisional" ? "provisional" : "speed";
  const name = sanitizeForEmail(formData.get("name"));
  const email = sanitizeForEmail(formData.get("email"));
  const phone = sanitizeForEmail(formData.get("phone"));
  const quantity = sanitizeForEmail(formData.get("quantity"));
  const dvdCount = sanitizeForEmail(formData.get("dvd_count"));
  const bdCount = sanitizeForEmail(formData.get("bd_count"));
  const comicCount = sanitizeForEmail(formData.get("comic_count"));
  const otherCount = sanitizeForEmail(formData.get("other_count"));
  const boxOption = sanitizeForEmail(formData.get("box_option"));
  const paymentMethod = sanitizeForEmail(formData.get("payment_method"));
  const productDetails = sanitizeForEmail(formData.get("product_details"));
  // お知らせメール（特定電子メール法の事前同意）。チェック済みのときだけ true とする。
  // 未チェックのcheckboxはFormDataに含まれないため、値が存在しない場合もfalse扱い。
  const newsletterOptInRaw = formData.get("newsletter_opt_in");
  const newsletterOptIn = newsletterOptInRaw === "true" || newsletterOptInRaw === "on";
  // 店舗宛・お客様宛メールの両方に入れる1行。Gmail側のApps Scriptが文字列で読み取るため、
  // 文言・コロンの位置を変更しない。未同意の場合は「お知らせメール:」のみ（後ろ空欄）。
  const newsletterLine = `お知らせメール:${
    newsletterOptIn
      ? "高買屋(運営:有限会社萬屋カンパニー)から、クーポン、買取金額アップキャンペーンなどのお知らせメールを受け取る"
      : ""
  }`;

  // 仮査定申請の最低本数（アダルトDVD・ブルーレイ・イメージDVD/BD合計5本以上、
  // またはそれらが0冊でコミックのみ10冊以上）。クライアント側のチェックを
  // すり抜けた場合の保険として、サーバー側でも同じ条件で検証する。
  if (course === "provisional") {
    const mainCount =
      (Number(dvdCount) || 0) + (Number(bdCount) || 0) + (Number(otherCount) || 0);
    const comicCountNum = Number(comicCount) || 0;
    const meetsMinimum = mainCount >= 5 || (mainCount === 0 && comicCountNum >= 10);
    if (!meetsMinimum) {
      const displayCount = mainCount > 0 ? mainCount : comicCountNum;
      const unit = mainCount > 0 ? "本" : "冊";
      return Response.json(
        {
          success: false,
          error: `買取は、アダルトDVD・ブルーレイ（イメージDVD・BD含む）合わせて5本以上（コミックのみの場合は10冊以上）からです。現在${displayCount}${unit}です。`,
        },
        { status: 400 }
      );
    }
  }

  // スピード買取の最低本数（5本以上）。クライアント側の min={5}・required を
  // すり抜けた場合の保険として、サーバー側でも同じ条件で検証する。
  if (course === "speed" && (Number(quantity) || 0) < 5) {
    return Response.json(
      {
        success: false,
        error: `買取は5本以上からです。現在${Number(quantity) || 0}本です。`,
      },
      { status: 400 }
    );
  }

  // スピード買取の段ボール選択・お支払い方法。クライアント側のrequired属性を
  // すり抜けた場合の保険として、サーバー側でも必須であることを検証する。
  // これらは申込み後の案内文（発送方法・支払い後の案内）を決める分岐に使うため、
  // 空のまま処理すると誤った案内がお客様に届いてしまう。
  if (course === "speed" && (!boxOption || !paymentMethod)) {
    return Response.json(
      {
        success: false,
        error: "発送用の段ボールとお支払い方法を選択してください。",
      },
      { status: 400 }
    );
  }

  const productImages = formData
    .getAll("images")
    .filter((entry) => entry instanceof File && entry.size > 0);

  // 仮査定申請は商品画像が必須。クライアント側のrequired属性をすり抜けた場合の保険。
  if (course === "provisional" && productImages.length === 0) {
    return Response.json(
      { success: false, error: "商品の画像を1枚以上アップロードしてください。" },
      { status: 400 }
    );
  }

  // 商品画像の枚数上限。クライアント側のチェックをすり抜けた場合の保険。
  if (productImages.length > MAX_IMAGE_COUNT) {
    return Response.json(
      {
        success: false,
        error: `商品の画像は${MAX_IMAGE_COUNT}枚までアップロードできます（現在${productImages.length}枚選択されています）。枚数を減らして再度お試しください。`,
      },
      { status: 400 }
    );
  }

  const selfieFile = formData.get("selfie_photo");
  const idFile = formData.get("id_document_photo");
  const paypayQrFile = formData.get("paypay_qr_photo");
  const identityFiles = [selfieFile, idFile, paypayQrFile].filter(
    (entry) => entry instanceof File && entry.size > 0
  );

  const allFiles = [...productImages, ...identityFiles];

  // 添付ファイル（商品画像＋顔写真・身分証明書等）の合計サイズ上限。
  // クライアント側で圧縮済みであることを前提としているが、すり抜けた場合の保険として
  // Vercelのリクエストボディ上限（約4.5MB）に弾かれる前に分かりやすいエラーを返す。
  const allFilesTotalSize = allFiles.reduce((sum, f) => sum + f.size, 0);
  if (allFilesTotalSize > MAX_TOTAL_IMAGE_SIZE) {
    return Response.json(
      {
        success: false,
        error: `画像の合計サイズが大きすぎます（合計${
          MAX_TOTAL_IMAGE_SIZE / 1024 / 1024
        }MBまで）。枚数を減らして再度お試しください。`,
      },
      { status: 400 }
    );
  }

  for (const file of allFiles) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return Response.json(
        {
          success: false,
          error: `対応していないファイル形式です（jpg/pngのみ）：${file.name}`,
        },
        { status: 400 }
      );
    }
    if (file.size > MAX_FILE_SIZE) {
      return Response.json(
        {
          success: false,
          error: `ファイルサイズが大きすぎます（1枚${
            MAX_FILE_SIZE / 1024 / 1024
          }MBまで）：${file.name}`,
        },
        { status: 400 }
      );
    }
  }

  // ファイルをメール添付用にBase64エンコード。ここで扱うのはメモリ上のBufferのみ。
  let attachments = [];
  try {
    attachments = await Promise.all(
      allFiles.map(async (file) => ({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()).toString("base64"),
      }))
    );
  } catch {
    return Response.json(
      { success: false, error: "画像の読み込みに失敗しました。" },
      { status: 400 }
    );
  }

  const lines = [
    `コース：${courseLabel(course)}`,
    `お名前：${name}`,
    `メールアドレス：${email}`,
    `電話番号：${phone}`,
  ];

  if (course === "provisional") {
    const countParts = [];
    if (dvdCount) countParts.push(`DVD ${dvdCount}本`);
    if (bdCount) countParts.push(`ブルーレイ ${bdCount}本`);
    if (comicCount) countParts.push(`コミック ${comicCount}冊`);
    if (otherCount) countParts.push(`その他 ${otherCount}点`);
    lines.push(
      `買取点数の内訳：${countParts.length > 0 ? countParts.join("、") : "未記入"}`
    );
    if (productDetails) {
      lines.push(`買取商品の内容：${productDetails}`);
    }
  } else {
    lines.push(`買取希望商品の本数：${quantity}`);
  }

  if (boxOption) lines.push(`発送用の段ボール：${boxOption}`);
  if (course === "speed") {
    if (paymentMethod) lines.push(`お支払い方法：${paymentMethod}`);
    lines.push(
      `本人確認書類：顔写真「${selfieFile?.name || "未添付"}」／身分証明書「${idFile?.name || "未添付"}」`
    );
    if (paypayQrFile instanceof File && paypayQrFile.size > 0) {
      lines.push(`PayPay受け取り用QRコード：「${paypayQrFile.name}」`);
    }
  }
  if (productImages.length > 0) {
    lines.push(
      `添付画像：${productImages.length}枚（${productImages.map((f) => f.name).join("、")}）`
    );
  }
  lines.push(newsletterLine);

  // 店舗宛メールにのみ追記する合計点数・数量ボーナス早見表。
  // 申込みフォームでは本数がカテゴリ別（DVD/ブルーレイ/コミック等）にしか分からず、
  // A/Bどちらのボーナスランクが適用されるかは現物確認後でないと判定できないため、
  // 査定担当者が加算を忘れないよう、合計点数と早見表を店舗宛メールにのみ表示する。
  const totalQuantity =
    course === "provisional"
      ? (Number(dvdCount) || 0) +
        (Number(bdCount) || 0) +
        (Number(comicCount) || 0) +
        (Number(otherCount) || 0)
      : Number(quantity) || 0;

  const storeOnlyNotes = [
    `合計点数（申告ベース）：${totalQuantity}点`,
    "",
    "【数量ボーナス早見（該当する場合、査定時に加算）】",
    "Aランク（発売2週間以内・保証価格 / 発売1ヶ月以内・完品が対象）",
    "　10本以上 +1,500円 / 30本以上 +3,000円 / 50本以上 +6,000円 / 100本以上 個別見積り",
    "Bランク（発売1年以上・完品 / ディスクのみ・状態不良が対象）",
    "　30本以上 +300円 / 50本以上 +800円 / 100本以上 +2,000円",
    "※実際の適用ランクは現物確認後の区分により判定してください。",
    "※一部ジャンル（運用マニュアル参照）はまとめ買いボーナス（数量ボーナス）の対象外で、本数にも数えません。",
    "※セット商品（2枚組・3枚組等）は点数に関わらず1点としてカウントしてください（上記の合計点数は申告ベースのため、現物確認時に要再集計）。",
  ];

  const courseNameForBody = course === "provisional" ? "仮査定" : "スピード買取";
  const applicantSubject =
    course === "provisional"
      ? "【高買屋】仮査定のお申し込みを受け付けました"
      : "【高買屋】スピード買取のお申し込みを受け付けました";

  // 無料段ボールをご自身で用意いただいた場合のボーナスは、
  // 既存の box_option（ApplicationForm.js）・FAQと同じ内容で案内する。
  const boxBonusCallout = [
    "-------------------------------------------",
    `段ボールをご自身でご用意いただくと、査定額に+${boxBonus.amount}プラス！（ディスクのみ・レンタル品等を除く${getBoxBonusMinCount()}点以上の場合）`,
    "-------------------------------------------",
  ].join("\n");

  const boxSelfSupplied = boxOption.startsWith("自分で用意する");
  const paymentIsBank = paymentMethod.startsWith("銀行振込");

  const applicantFlow =
    course === "provisional"
      ? [
          "1. 担当者が内容を確認し、仮査定額をメールにてご案内いたします",
          "2. 仮査定額にご納得いただけましたら、ご案内するページ（発送確定フォーム）より本人確認書類・お振込み先情報をご提出の上、商品をご発送ください（商品到着後の正式な査定額にご承諾いただいた時点でご成約となります）。送り先の住所は、発送確定フォームのご登録後の画面に表示されます",
          "3. 商品到着後、現物を確認の上、正式な査定額を確定いたします",
          "4. 正式査定額をご案内し、ご同意いただけましたらお振込みいたします",
        ]
      : [
          "■ 次にしていただくこと",
          boxSelfSupplied
            ? "店からの連絡を待たずに、このまま発送していただけます。商品を箱や袋に入れてお送りください。"
            : "無料の段ボールをお送りします。届いてから、商品を入れて発送してください。",
          ...(boxSelfSupplied ? ["", boxBonusCallout] : []),
          "",
          `・送り先：${company.postalCode} ${company.address} ${company.shipTo} 宛　電話 ${company.phone}`,
          "・送り方：着払い（運送会社の指定はありません。発送や集荷はお客様でお手配ください）",
          "・伝票：お名前・ご住所・電話番号を読みやすい字でご記入ください。店に届いたとき、どなたのお荷物か確認するためです",
          "・発送した時点でご成約となり、以後のキャンセルはできません",
          "",
          "■ 発送後の流れ",
          "1. 商品の到着後、最短翌日に査定結果をメールでお知らせします",
          paymentIsBank
            ? "2. そのメールへの返信で、振込先口座をお知らせください。確認後にお振込みします"
            : "2. お申し込み時のQRコードあてにお支払いします",
        ];

  const applicantCancelPolicy =
    course === "provisional"
      ? "仮査定額のご案内後、発送前であればいつでもキャンセル可能です（キャンセル料等は一切かかりません）。また、発送後の現物確認で正式査定額が仮査定額と大きく異なる場合はご返送も可能ですが、その際の返送料はお客様のご負担となります。本人確認書類等は、発送を決めていただいた段階で初めてご提出いただく形のため、仮査定のみをご希望の場合に本人確認書類をご提出いただく必要はございません。"
      : "スピード買取は、商品を発送いただいた時点でご成約となります。発送前であればキャンセル可能ですが、発送後のキャンセルはお受けできません。査定額は当社の買取基準に基づき確定させていただきますので、あらかじめご了承ください。";

  const applicantText = [
    `${name} 様`,
    "",
    `この度は「${courseNameForBody}」にお申し込みいただき、誠にありがとうございます。`,
    "以下の内容でお申し込みを承りました。",
    "",
    "【お申し込み内容】",
    "――――――――――――――――",
    ...lines,
    "――――――――――――――――",
    "",
    ...(course === "provisional" ? ["■ 今後の流れ"] : []),
    ...applicantFlow,
    "",
    "■ キャンセルについて",
    applicantCancelPolicy,
    "",
    "ご不明点がございましたら、お気軽にお問い合わせください。",
    `電話：${company.phone}`,
    `電話受付時間：${company.phoneHours}`,
    "",
    `高買屋（${company.legalName}）`,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // 開発中などAPIキー未設定の場合はここで分かりやすく失敗させる。
    // Resendにサインアップし、RESEND_API_KEY を .env.local に設定してください。
    console.error("RESEND_API_KEY が設定されていません。");
    return Response.json(
      {
        success: false,
        error: "現在お申し込みを受け付けられません。恐れ入りますがお電話でお問い合わせください。",
      },
      { status: 500 }
    );
  }

  const fromAddress =
    process.env.RESEND_FROM_EMAIL || "高買屋 査定フォーム <noreply@mail.pb-kaitori.com>";

  // 店舗宛メール（画像添付あり）。こちらの送信成功を申し込み受付の成否とする。
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [TO_EMAIL],
        reply_to: email || undefined,
        subject:
          course === "provisional"
            ? "【高買屋】仮査定申請がありました"
            : "【高買屋】スピード買取のお申し込みがありました",
        text: [...lines, "", ...storeOnlyNotes].join("\n"),
        attachments: attachments.length > 0 ? attachments : undefined,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Resend送信エラー（店舗宛）:", res.status, errText);
      return Response.json(
        { success: false, error: "メール送信に失敗しました。" },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("買取申込フォームの送信中にエラーが発生しました（店舗宛）:", err);
    return Response.json(
      { success: false, error: "予期しないエラーが発生しました。" },
      { status: 500 }
    );
  }

  // 申込者宛の自動返信メール（画像添付なし）。
  // 店舗宛メールが送れていれば申し込み自体は成立しているため、
  // こちらが失敗してもリクエスト全体は失敗させず、ログのみ残す。
  // メール形式・長さ上限（254文字）を満たさない場合は、任意のアドレスへの
  // 定型文送信の悪用を避けるため自動返信をスキップする（店舗宛メールは送信済み）。
  if (email && EMAIL_PATTERN.test(email) && email.length <= MAX_EMAIL_LENGTH) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [email],
          subject: applicantSubject,
          text: applicantText,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Resend送信エラー（申込者宛自動返信）:", res.status, errText);
      }
    } catch (err) {
      console.error("申込者宛自動返信メールの送信中にエラーが発生しました:", err);
    }
  }

  // attachments / files はここでスコープを抜けて破棄される（ディスクには一度も書き出していない）。
  return Response.json({ success: true });
}
