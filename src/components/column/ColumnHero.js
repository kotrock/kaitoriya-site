import Image from "next/image";
import PageHero from "@/components/PageHero";

export default function ColumnHero({ title, lead, readMinutes, eyecatch }) {
  return (
    <>
      <PageHero eyebrow="COLUMN" title={title} lead={lead} />
      {(readMinutes || eyecatch) && (
        <section className="w-full px-6 md:px-8 pt-8">
          <div className="max-w-[700px] mx-auto flex flex-col gap-5">
            {readMinutes && (
              <div className="flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#726b5e] bg-[#f7f3ee] border border-[#ece6dc] rounded-full px-4 py-1.5">
                  読了目安 約{readMinutes}分
                </span>
              </div>
            )}
            {eyecatch && (
              <div className="rounded-2xl overflow-hidden border border-[#ece6dc]">
                <Image
                  src={eyecatch.src}
                  alt={eyecatch.alt}
                  width={eyecatch.width}
                  height={eyecatch.height}
                  className="w-full h-auto"
                />
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
