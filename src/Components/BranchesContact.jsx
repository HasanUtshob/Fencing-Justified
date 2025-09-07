// components/BranchesContact.jsx
import { useState } from "react";
import { HiOutlineLocationMarker} from "react-icons/hi";
import combiator from "../assets/images/combiator.png"
import chennai from "../assets/images/chennai.svg"
import Goa from "../assets/images/Goa.svg"
import Hydarabad from "../assets/images/Hydarabad.svg"
import Mumbai from "../assets/images/Mumbai (1).svg"
import KochiIcon from "../assets/images/Kochi (1).svg"

const BRANCHES = [
  {
    key: "coimbatore",
    name: "Coimbatore",
    address: "JRR Towers (2nd Floor), Pattalamma Temple Rd, Basavanagudi, Bangalore, 560004",
    phone: "+91 98765 43210",
    email: "contact@jfproducts.in",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.066321511006!2d77.564!3d12.951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3AJRRTowers!2sBasavanagudi!5e0!3m2!1sen!2sin!4v1711111111111",
  },
  {
    key: "chennai",
    name: "Chennai",
    address: "Anna Salai, Chennai, 600002",
    phone: "+91 90210 11111",
    email: "chennai@jfproducts.in",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2836.421687964757!2d80.24584063062217!3d13.042468956757517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526647c977dd31%3A0x652eeb05107197a4!2sAnna%20Salai%2C%20Chennai%2C%20Tamil%20Nadu%2C%20India!5e0!3m2!1sen!2sbd!4v1757262309326!5m2!1sen!2sbd",
  },
  {
    key: "hyderabad",
    name: "Hyderabad",
    address: "Banjara Hills, Hyderabad, 500034",
    phone: "+91 90000 33333",
    email: "hyd@jfproducts.in",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.9883575283525!2d78.43895663847641!3d17.41234636571723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97001e167ca7%3A0x90d07703d94df960!2s500034%20DR.Br.A.N.Anand%20house!5e0!3m2!1sen!2sbd!4v1757262417279!5m2!1sen!2sbd",
  },
  {
    key: "goa",
    name: "Goa",
    address: "Panaji, Goa 403001",
    phone: "+91 98888 22222",
    email: "goa@jfproducts.in",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3844.7481947570755!2d73.82890101019848!3d15.497970854416442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfc14302bf8713%3A0x61cf76d018310017!2sEasy%20Hostels%20Goa!5e0!3m2!1sen!2sbd!4v1757262514416!5m2!1sen!2sbd",
  },
  {
    key: "kochi",
    name: "Kochi",
    address: "Marine Drive, Kochi, 682031",
    phone: "+91 95555 77777",
    email: "kochi@jfproducts.in",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.46!2d76.27!3d9.97!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sMarine%20Drive%20Kochi!5e0!3m2!1sen!2sin!4v1711111111115",
  },
  {
    key: "mumbai",
    name: "Mumbai",
    address: "BKC, Mumbai, 400051",
    phone: "+91 92222 44444",
    email: "mumbai@jfproducts.in",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.93!2d72.86!3d19.07!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sBKC!5e0!3m2!1sen!2sin!4v1711111111116",
  },
];

export default function BranchesContact() {
  const [active, setActive] = useState(BRANCHES[0]);

  return (
    <section className="w-full py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Pill tabs header */}
        <div className="relative mb-4">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold bg-[#9AD94B] text-[#0A2E5C] px-3 py-1 rounded-full shadow">
            OUR BRANCHES
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 mb-5">
          {BRANCHES.map((b) => {
  
            const getIcon = (cityKey) => {
              switch(cityKey) {
                case 'coimbatore':
                  return combiator;
                case 'chennai':
                  return chennai;
                case 'hyderabad':
                  return Hydarabad;
                case 'goa':
                  return Goa;
                case 'kochi':
                  return KochiIcon;
                case 'mumbai':
                  return Mumbai;
                default:
                  return combiator; 
              }
            };

            return (
              <button
                key={b.key}
                onClick={() => setActive(b)}
                className={`flex items-center justify-center p-3 rounded-xl border transition
                  ${active.key === b.key
                    ? "bg-[#EAF4FF] border-[#0A2E5C] text-[#0A2E5C]"
                    : "bg-white border-gray-200 text-gray-600 hover:border-[#0A2E5C]/40"}`}
              >
                {/* City icon image only */}
                <img 
                  src={getIcon(b.key)} 
                  alt={`${b.name} icon`}
                  className="w-15 object-contain"
                />
              </button>
            );
          })}
        </div>

        {/* Main grid */}
        <div className="rounded-3xl border border-gray-200 p-3 md:p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {/* Left: Form card */}
            <div className="rounded-3xl p-6 md:p-8 text-white h-[480px] flex flex-col"
                 style={{ background: "linear-gradient(180deg, var(--Blue, rgba(0,43,85,1)) 0%, #0E4D9A 100%)" }}>
              <h3 className="text-2xl font-semibold mb-6">Contact Us</h3>

              <form  className="space-y-4 flex-1">
                <input className="w-full rounded-2xl bg-white/10 focus:bg-white/15 outline-none px-4 py-3 placeholder-white/80"
                       placeholder="Your Name" required />
                <input type="email" className="w-full rounded-2xl bg-white/10 focus:bg-white/15 outline-none px-4 py-3 placeholder-white/80"
                       placeholder="Email" required />
                <input className="w-full rounded-2xl bg-white/10 focus:bg-white/15 outline-none px-4 py-3 placeholder-white/80"
                       placeholder="Phone *" required />
                <textarea rows="4" className="w-full rounded-2xl bg-white/10 focus:bg-white/15 outline-none px-4 py-3 placeholder-white/80"
                          placeholder="Write message" />
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-medium text-[#0A2E5C]"
                  style={{ background: "linear-gradient(90deg,#9AD94B,#68C03B)" }}
                >
                  Submit
                </button>
              </form>

            </div>

            {/* Right: Map + address bubble */}
            <div className="relative h-[480px]">
              <div className="rounded-2xl overflow-hidden bg-gray-100 h-full">
                <iframe
                  src={active.mapSrc}
                  title={`${active.name} map`}
                  loading="lazy"
                  className="w-full h-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* address bubble */}
              <div className="absolute left-3 right-3 -bottom-6 md:left-auto md:right-6 md:w-[80%]">
                <div className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-100">
                  <div className="h-10 w-10 rounded-full bg-[conic-gradient(from_180deg,#9AD94B,#68C03B)] grid place-items-center text-white">
                    <HiOutlineLocationMarker />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0A2E5C]">{active.name}</div>
                    <p className="text-sm text-gray-700">{active.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* spacing for address bubble */}
          <div className="h-8" />
        </div>
      </div>
    </section>
  );
}
