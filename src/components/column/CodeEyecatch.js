// アイキャッチ画像がない記事用の「コードで描くアイキャッチ」。
// public/dvd_flow_eyecatch.png と同じ見た目（赤帯＋ベージュ背景＋中央タイトル＋アイコン＋黒ラベル）を
// 画像ファイルを作らずに再現する。
export default function CodeEyecatch({ line1, line2, icons = [], label, compact = false }) {
  return (
    <div className="relative w-full aspect-[1200/630] bg-[#f7f3ee] overflow-hidden flex flex-col">
      <div
        className={`bg-[#b3242b] text-white text-center font-bold ${
          compact ? "text-[10px] py-1.5" : "text-sm py-3"
        }`}
      >
        高買屋 買取コラム
      </div>
      <div className="flex-1 flex flex-col items-center justify-center gap-2 px-4 text-center">
        {line1 && (
          <span
            className={`font-bold text-[#4a453d] ${compact ? "text-[10px]" : "text-sm"}`}
          >
            {line1}
          </span>
        )}
        <span
          className={`font-extrabold text-[#b3242b] leading-snug ${
            compact ? "text-xs" : "text-xl sm:text-2xl"
          }`}
        >
          {line2}
        </span>
        {icons.length > 0 && (
          <div className={`flex items-center justify-center gap-3 ${compact ? "mt-1" : "mt-3"}`}>
            {icons.map((Icon, i) => (
              <Icon
                key={i}
                className={compact ? "w-3.5 h-3.5 text-[#8f1c22]" : "w-7 h-7 text-[#8f1c22]"}
              />
            ))}
          </div>
        )}
        {label && (
          <span
            className={`bg-[#26221e] text-white rounded-full font-bold ${
              compact ? "text-[9px] px-2 py-0.5 mt-1" : "text-xs px-3 py-1 mt-2"
            }`}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
