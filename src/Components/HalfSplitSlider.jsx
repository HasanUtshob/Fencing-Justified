import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Bg from "../assets/images/bg card.png"

export default function HalfSplitSlider() {
  const slides = [
    {
      img: "https://i.ibb.co.com/m5yFkcWL/image-3.png",
      title: "JF Privezy Grass Wall",
      text: "The Perfect Blend Of Greenery",
      cta: { label: "Shop Now", href: "#" },
      gradient: "from-emerald-500 via-green-500 to-teal-600",
      bgGradient: "from-emerald-50 via-green-50 to-teal-50"
    },
    {
      img: "https://i.ibb.co.com/hJCZG65b/image.png",
      title: "JF PolyHex Mesh",
      text: "Secure Your Farm , Save Your Gudget",
      cta: { label: "Shop Now", href: "#" },
      gradient: "from-blue-500 via-indigo-500 to-purple-600",
      bgGradient: "from-blue-50 via-indigo-50 to-purple-50"
    },
    {
      img: "https://i.ibb.co.com/FkLsp8V4/image-1.png",
      title: "JF Australian Trellis",
      text: "Where Aesthetics Meet Durability",
      cta: { label: "Shop Now", href: "#" },
      gradient: "from-orange-500 via-red-500 to-pink-600",
      bgGradient: "from-orange-50 via-red-50 to-pink-50"
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 py-2">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, A11y]}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        pagination={{ 
          clickable: true,
          bulletClass: 'swiper-pagination-bullet !bg-white/70 !w-3 !h-3',
          bulletActiveClass: 'swiper-pagination-bullet-active !bg-white !scale-125'
        }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        speed={800}
        spaceBetween={24}
        className="!pb-16"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className={`bg-gradient-to-br ${s.bgGradient} grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch rounded-3xl overflow-hidden shadow-2xl shadow-black/10 hover:shadow-3xl hover:shadow-black/20 transition-all duration-500 group mx-4`}>
              {/* Left: Image Section */}
              <div className="relative overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
                  style={{ backgroundImage: `url(${Bg})` }}
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-10`} />
                <div className="relative p-8 lg:p-12 h-full flex items-center justify-center min-h-[400px] lg:min-h-[500px]">
                  <div className="relative group-hover:scale-105 transition-transform duration-700 ease-out">
                    <div className="absolute -inset-4 bg-gradient-to-r from-white/20 to-white/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <img
                      src={s.img}
                      alt={s.title}
                      className="relative w-full h-full object-cover rounded-2xl shadow-xl shadow-black/20"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Content Section */}
              <div className="relative p-8 lg:p-12 flex flex-col justify-center bg-[#F2F4F6] backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent leading-tight font-poppins">
                      {s.title}
                    </h2>
                    <div className={`w-20 h-1 bg-gradient-to-r ${s.gradient} rounded-full`} />
                  </div>
                  
                  <p className="text-gray-700 text-lg lg:text-xl leading-relaxed font-medium max-w-md">
                    {s.text}
                  </p>
                  
                  <div className="pt-4">
                    <a
                      href={s.cta.href}
                      className={`group/btn relative inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r ${s.gradient} rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {s.cta.label}
                        <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        
        {/* Custom Navigation Buttons */}
        <div className="swiper-button-prev !w-12 !h-12 !bg-white/90 !backdrop-blur-sm !rounded-full !shadow-lg !border-0 after:!text-lg after:!font-bold after:!text-gray-700 !left-4 hover:!bg-[#B0DD1D] hover:!scale-110 !transition-all !duration-300" />
        <div className="swiper-button-next !w-12 !h-12 !bg-white/90 !backdrop-blur-sm !rounded-full !shadow-lg !border-0 after:!text-lg after:!font-bold after:!text-gray-700 !right-4 hover:!bg-[#B0DD1D] hover:!scale-110 !transition-all !duration-300" />
      </Swiper>
    </div>
  );
}
