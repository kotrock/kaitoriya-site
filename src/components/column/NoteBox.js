const TONE_STYLES = {
  point: {
    box: "bg-[#f7f3ee] border border-[#ece6dc]",
    label: "text-[#b3242b]",
    text: "ポイント",
  },
  caution: {
    box: "bg-[#fdf3ec] border border-[#f0ddc8]",
    label: "text-[#a8601f]",
    text: "注意",
  },
};

export default function NoteBox({ tone = "point", children }) {
  const style = TONE_STYLES[tone];
  return (
    <div className={`rounded-2xl p-5 flex flex-col gap-1.5 ${style.box}`}>
      <span className={`text-xs font-bold ${style.label}`}>{style.text}</span>
      <div className="text-xs text-[#726b5e] leading-relaxed flex flex-col gap-1.5">
        {children}
      </div>
    </div>
  );
}
