export function MarqueeStrip() {
  return (
    <section className="bg-[#1A3A27] text-[#F5F2E9] py-4 overflow-hidden border-y border-[#D5A04B]/25">
      <div className="animate-gs-marquee flex items-center gap-8 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase whitespace-nowrap">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 pr-8">
            <span>LANDSCAPE EXECUTION</span>
            <span className="text-[#D5A04B]">✦</span>
            <span>INDOOR &amp; OUTDOOR PLANTS</span>
            <span className="text-[#D5A04B]">✦</span>
            <span>MPLA ARCHITECT COLLABORATION</span>
            <span className="text-[#D5A04B]">✦</span>
            <span>WHOLESALE NURSERY</span>
            <span className="text-[#D5A04B]">✦</span>
            <span>TERRACE &amp; RESORT GARDENS</span>
            <span className="text-[#D5A04B]">✦</span>
            <span>ORGANIC SOIL &amp; COCOPEAT</span>
            <span className="text-[#D5A04B]">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
