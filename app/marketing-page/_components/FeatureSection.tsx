export default function FeatureSectionV3() {
    return (
      <section className="w-full py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        
          <div className="h-full flex items-center">
            <div className="bg-[#0a0a1a] rounded-3xl border border-gray-800 p-10 md:p-12 h-full w-full flex flex-col justify-center">
              <h2 className="text-[40px] leading-[48px] font-bold text-white mb-6">
                Complex yet simple.
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed">
                Powerful yet intuitive. Designed for every industry. Tailored for every user. Waltz AI — The Future of
                Intelligent Marketing.
              </p>
            </div>
          </div>
  
     
          <div className="h-full flex items-center">
            <div className="bg-[#0a0a1a] rounded-3xl border border-gray-800 p-8 h-full w-full flex items-center justify-center">
           
              <div className="w-[80%] aspect-video rounded-xl bg-[#1a0e0e] shadow-[0_0_30px_rgba(255,100,50,0.2)] border border-[#ff6432] border-opacity-20"></div>
            </div>
          </div>
        </div>
      </section>
    )
  }