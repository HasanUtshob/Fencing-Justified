import { useState } from "react";
import { BsQuote } from "react-icons/bs";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";
import { FaStar } from "react-icons/fa";

const DATA = [
  {
    text: "Excellent quality fencing materials! The installation was smooth and the durability is outstanding. Our agricultural land is now perfectly secured. Highly recommend JF Products for their professional service.",
    author: "Arjun Mehta",
    media: "https://i.ibb.co.com/N6cdKgQr/Group-458.png",
  },

];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const prev = () => setI((p) => (p === 0 ? DATA.length - 1 : p - 1));
  const next = () => setI((p) => (p + 1) % DATA.length);
  const t = DATA[i];

  return (
    <section className="w-full py-16 md:py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 via-purple-400/5 to-pink-400/5"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-purple-400/10 to-pink-600/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6">
            Why Customers Love{" "}
            <span className="inline-block w-6 h-6 align-middle bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg mx-2 shadow-lg"></span>{" "}
            Us?
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Discover what our satisfied customers have to say about our premium fencing solutions and exceptional service quality.
          </p>
        </div>

        {/* Enhanced Content */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-center">
          
          {/* Enhanced Quote Card */}
          <div className="group relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 p-8 md:p-10 transition-all duration-500 hover:shadow-3xl hover:-translate-y-2 w-full max-w-2xl">
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            
            {/* Enhanced Quote Icon */}
            <div className="relative mb-6">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BsQuote className="text-white text-3xl" />
              </div>
            </div>

            {/* Enhanced Text */}
            <blockquote className="text-gray-800 text-lg leading-8 mb-8 font-medium relative text-left">
              <span className="text-6xl text-blue-200 absolute -top-4 -left-2 font-serif">"</span>
              <span className="relative z-10">{t.text}</span>
              <span className="text-6xl text-blue-200 absolute -bottom-8 -right-2 font-serif">"</span>
            </blockquote>

            {/* Enhanced Author Section */}
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="font-bold text-gray-900 text-lg mb-1">— {t.author}</div>
                </div>

                {/* Enhanced Navigation Controls */}
                <div className="flex items-center gap-3 ml-4">
                  <button
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="h-12 w-12 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    <HiOutlineArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next testimonial"
                    className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white flex items-center justify-center hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    <HiOutlineArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Testimonial Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {DATA.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setI(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === i
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Enhanced Media Card */}
          <div className="group relative">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            
            {/* Main Image Container */}
            <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-4 shadow-2xl border border-white/50 backdrop-blur-sm group-hover:shadow-3xl transition-all duration-500">
              <div className="rounded-2xl overflow-hidden bg-white shadow-lg">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img
                    src={t.media}
                    alt={`${t.author} - Customer testimonial`}
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Overlay with Customer Info */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <div className="font-bold text-lg mb-1">{t.author}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full shadow-lg"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full shadow-lg"></div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
