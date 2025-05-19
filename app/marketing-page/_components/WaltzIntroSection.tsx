export default function IntroSection() {
    return (
      <section className="max-w-6xl mx-auto py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 lg:gap-24 items-center">
          {/* Left column with heading */}
          <div>
            <h2 className="text-[40px] leading-[48px] font-bold text-white">
              Introducing Waltz AI where intelligence meets automation
            </h2>
          </div>
  
          {/* Right column with description */}
          <div>
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
              At its core, the Smart Autonomous Data HUB (SADH) — a self-learning powerhouse that tracks, stores, and
              optimizes consumer behaviour in real time.
            </p>
          </div>
        </div>
      </section>
    )
  }