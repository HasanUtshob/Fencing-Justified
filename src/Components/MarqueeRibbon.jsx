import Marquee from "react-fast-marquee";
import mq from "../assets/images/mq.png"

export default function MarqueeRibbon() {
  const items = [
    { label: "Quality Product" },
    { label: "Shipping Across India" },
  ];

  return (
    <section className="relative py-10 overflow-hidden">
      {/* tilt effect */}
      <div className="-rotate-2 origin-center w-[120vw] mx-[-10vw]">
        <div className="bg-[rgba(27,127,225,0.15)] border border-[#0A2E5C]/40 py-4">
          <Marquee
            gradient={false}
            speed={50}
            pauseOnHover={true}
            className="flex items-center gap-12"
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-6 whitespace-nowrap"
              >
               <img src={mq} alt="" className="w-10" />
                <span className="font-semibold text-[#0A2E5C]">
                  {items[i % items.length].label}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
