export default function FaqAccordion({ faqs }) {
  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq) => (
        <details
          key={faq.q}
          className="group border border-[#ece6dc] rounded-xl bg-[#f7f3ee] overflow-hidden"
        >
          <summary className="cursor-pointer list-none py-4 px-6 flex items-center justify-between gap-3 text-sm font-bold text-[#26221e]">
            <span className="flex gap-2.5">
              <span className="text-[#b3242b]">Q</span>
              {faq.q}
            </span>
            <span className="text-[#b3242b] text-lg leading-none group-open:rotate-45 transition-transform shrink-0">
              +
            </span>
          </summary>
          <div className="flex gap-2.5 text-[13px] leading-loose text-[#5c554d] px-6 pb-5">
            <span className="text-[#726b5e] font-bold shrink-0">A</span>
            <span>{faq.a}</span>
          </div>
        </details>
      ))}
    </div>
  );
}
