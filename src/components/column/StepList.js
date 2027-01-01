export default function StepList({ steps }) {
  return (
    <ol className="flex flex-col gap-3">
      {steps.map((step, i) => (
        <li
          key={i}
          className="flex gap-3 bg-[#f7f3ee] border border-[#ece6dc] rounded-xl p-4"
        >
          <span className="shrink-0 w-7 h-7 rounded-full bg-[#b3242b] text-white text-xs font-bold flex items-center justify-center">
            {i + 1}
          </span>
          <div className="text-sm leading-loose text-[#5c554d] flex flex-col gap-0.5">
            {step.title && (
              <span className="font-bold text-[#26221e]">{step.title}</span>
            )}
            <span>{step.body}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
