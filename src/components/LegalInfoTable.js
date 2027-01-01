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

export default function LegalInfoTable({ rows, labelPaddingY = "py-4" }) {
  return (
    <div className="max-w-[700px] mx-auto bg-white border border-[#ece6dc] rounded-2xl overflow-hidden">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="grid grid-cols-1 sm:grid-cols-[140px_1fr] border-b border-[#ece6dc] last:border-b-0 text-sm"
        >
          <div
            className={`bg-[#f7f3ee] ${labelPaddingY} px-5 font-bold text-[#26221e]`}
          >
            {label}
          </div>
          <RowValue value={value} />
        </div>
      ))}
    </div>
  );
}
