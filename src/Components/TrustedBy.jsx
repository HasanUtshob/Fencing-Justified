import Delivery from "../assets/images/1.png"
import Premium from "../assets/images/2.png"
import Review from "../assets/images/3.png"

export default function TrustedBy() {
  return (
    <section className="w-full py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-2xl text-white p-12 md:p-20 relative overflow-hidden group" style={{ background: "rgba(0, 43, 85, 1)" }}>
          {/* Animated Background Elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-300 rounded-full animate-pulse"></div>
            <div className="absolute top-20 right-20 w-16 h-16 bg-blue-300 rounded-full animate-bounce delay-300"></div>
            <div className="absolute bottom-20 left-20 w-12 h-12 bg-green-300 rounded-full animate-ping delay-500"></div>
            <div className="absolute bottom-10 right-10 w-24 h-24 bg-purple-300 rounded-full animate-pulse delay-700"></div>
          </div>

          {/* Heading */}
          <h2 className="text-center text-2xl md:text-4xl font-bold mb-16 relative z-10 animate-fade-in-up">
            Trusted by over <span className="text-yellow-300 animate-pulse">6K+</span> customers
          </h2>

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 place-items-center relative z-10">
            {/* Premium Products */}
            <div className="flex items-center justify-center gap-4 group/item hover:scale-105 transition-all duration-300 animate-slide-in-left">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 group-hover/item:bg-white/30 group-hover/item:scale-110 transition-all duration-300 group-hover/item:rotate-12">
                <img src={Premium} alt="Premium" className="group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div className="text-center md:text-left">
                <div className="text-lg font-semibold group-hover/item:text-yellow-300 transition-colors duration-300">Premium</div>
                <div className="text-blue-100 group-hover/item:text-white transition-colors duration-300">Products</div>
              </div>
            </div>

            {/* Google Reviews */}
            <div className="flex items-center justify-center gap-4 group/item hover:scale-105 transition-all duration-300 animate-slide-in-up delay-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 group-hover/item:bg-white/30 group-hover/item:scale-110 transition-all duration-300 group-hover/item:rotate-12">
                <img src={Review} alt="Reviews" className="group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div className="text-center md:text-left">
                <div className="text-lg font-semibold group-hover/item:text-yellow-300 transition-colors duration-300">4000+</div>
                <div className="text-blue-100 group-hover/item:text-white transition-colors duration-300">Google Review</div>
              </div>
            </div>

            {/* Delivery */}
            <div className="flex items-center justify-center gap-4 group/item hover:scale-105 transition-all duration-300 animate-slide-in-right delay-400">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 group-hover/item:bg-white/30 group-hover/item:scale-110 transition-all duration-300 group-hover/item:rotate-12">
                <img src={Delivery} alt="Delivery" className="group-hover/item:scale-110 transition-transform duration-300" />
              </div>
              <div className="text-center md:text-left">
                <div className="text-lg font-semibold group-hover/item:text-yellow-300 transition-colors duration-300">Delivery</div>
                <div className="text-blue-100 group-hover/item:text-white transition-colors duration-300">Across India</div>
              </div>
            </div>
          </div>

          {/* Floating Animation Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-300 rounded-full animate-float"></div>
            <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-blue-300 rounded-full animate-float-delayed"></div>
            <div className="absolute top-1/2 left-1/6 w-1 h-1 bg-green-300 rounded-full animate-twinkle"></div>
            <div className="absolute top-1/3 right-1/6 w-2 h-2 bg-purple-300 rounded-full animate-twinkle-delayed"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.5);
          }
        }

        @keyframes twinkle-delayed {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.3);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out;
        }

        .animate-slide-in-up {
          animation: slide-in-up 0.8s ease-out;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 4s ease-in-out infinite 1s;
        }

        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }

        .animate-twinkle-delayed {
          animation: twinkle-delayed 2.5s ease-in-out infinite 0.5s;
        }
      `}</style>
    </section>
  );
}
