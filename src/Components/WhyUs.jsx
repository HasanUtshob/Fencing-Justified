import un from "../assets/images/4.png"
import cu from "../assets/images/5.png"
import inn from "../assets/images/6.png"


export default function WhyUs() {
  return (
    <section className="w-full py-16 md:py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-pink-400/10"></div>
      <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      <div className="mx-auto max-w-7xl px-4 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6">
            Why Us
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
            We specialize in delivering durable and innovative fencing solutions built to last. With 
            a focus on quality and trust, we help secure spaces across industries and 
            communities.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* Left Card - Unmatched Durability */}
          <div className="group relative bg-gradient-to-br from-white via-blue-50 to-indigo-100 rounded-3xl p-8 shadow-xl border border-white/50 backdrop-blur-sm transition-all duration-500 hover:scale-110 hover:shadow-2xl cursor-pointer overflow-hidden">
            {/* Hover Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" style={{ background: "rgba(0, 43, 85, 1)" }}></div>
            
            {/* Card Content */}
            <div className="relative z-10">
              <div className="mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:bg-white/20 transition-all duration-300 border border-blue-100">
                  <img src={un} alt="Unmatched Durability" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mb-4 transition-colors duration-300">
                  Unmatched Durability with Corrosion-Free Technology
                </h3>
              </div>
              <p className="text-gray-700 group-hover:text-blue-100 leading-relaxed transition-colors duration-300">
                Our JF-270 barbed wire features a robust 270 GSM zinc coating, 
                ensuring superior resistance against rust and corrosion. Paired with 
                stainless steel binding wire, our fencing solutions are designed to 
                withstand harsh environmental conditions, offering longevity and 
                reliability.
              </p>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400/30 to-purple-600/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
          </div>

          {/* Center Card - Customer-Centric Approach */}
          <div className="group relative bg-gradient-to-br from-white via-green-50 to-emerald-100 rounded-3xl p-8 shadow-xl border border-white/50 backdrop-blur-sm transition-all duration-500 hover:scale-110 hover:shadow-2xl cursor-pointer overflow-hidden">
            {/* Hover Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" style={{ background: "rgba(0, 43, 85, 1)" }}></div>
            
            {/* Card Content */}
            <div className="relative z-10">
              <div className="mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:bg-white/20 transition-all duration-300 border border-green-100">
                  <img src={cu} alt="Customer-Centric" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mb-4 transition-colors duration-300">
                  Customer-Centric Approach
                </h3>
              </div>
              <p className="text-gray-700 group-hover:text-blue-100 leading-relaxed transition-colors duration-300">
                At JF Products, customer satisfaction is paramount. We pride ourselves on 
                delivering timely services, maintaining transparent 
                communication, and ensuring a seamless purchasing experience. Our 
                commitment to excellence is reflected in the positive feedback 
                from our valued clients.
              </p>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-yellow-400/30 to-orange-600/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
          </div>

          {/* Right Card - Innovative Product Range */}
          <div className="group relative bg-gradient-to-br from-white via-purple-50 to-pink-100 rounded-3xl p-8 shadow-xl border border-white/50 backdrop-blur-sm transition-all duration-500 hover:scale-110 hover:shadow-2xl cursor-pointer overflow-hidden">
            {/* Hover Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" style={{ background: "rgba(0, 43, 85, 1)" }}></div>
            
            {/* Card Content */}
            <div className="relative z-10">
              <div className="mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:bg-white/20 transition-all duration-300 border border-purple-100">
                  <img src={inn} alt="Innovative Range" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mb-4 transition-colors duration-300">
                  Innovative and Diverse Product Range
                </h3>
              </div>
              <p className="text-gray-700 group-hover:text-blue-100 leading-relaxed transition-colors duration-300">
                We offer a wide array of fencing solutions, including Polyhex Mesh, 
                Australian Trellis, and GI Poultry Mesh, catering to various needs from 
                agricultural to residential applications. Our products combine 
                functionality with aesthetic appeal, ensuring both security and style.
              </p>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-gradient-to-br from-purple-400/30 to-pink-600/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
          </div>

        </div>

        {/* Contact Button */}
        <div className="text-center mt-16">
          <button className="relative group bg-gradient-to-r from-green-400 via-green-500 to-emerald-600 hover:from-green-500 hover:via-green-600 hover:to-emerald-700 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-110 overflow-hidden">
            <span className="relative z-10">Contact Us</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
}
