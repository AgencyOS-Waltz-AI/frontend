import Image from "next/image"

export default function WhyWaltz() {
  return (
    <section className="max-w-6xl mx-auto  text-white py-20 md:py-24">
     
          <div className="grid grid-cols-1 md:grid-cols-[212px_1fr] gap-8 items-start">
          {/* Left image column - hidden on mobile/tablet */}
          <div className="hidden md:block">
            <div className="relative w-[212px] h-[318px]">
              <Image
                src="/images/ceo.jpg"
                alt="Eric Schouten, CEO at WaltzAI"
                fill
                className="object-cover rounded-md"
                priority
              />
            </div>
          </div>

          {/* Text content column */}
          <div className="space-y-8">
            {[
              `Today, marketing is broken. Everyone's stacking tools — CRMs, landing pages, ad optimizers — hoping they'll somehow work together. But real success isn't about having the most modules. It's about having a system that thinks — that adapts. That's why we built Waltz AI.`,
              `It's not just a platform. It's an AI-driven ecosystem that reads consumer behaviour in real-time and reshapes your entire marketing stack on the fly.`,
              `Landing pages? Ads? Funnels? They don't just run. They evolve. And they evolve based on what your customer actually does — not what you think they want. In Waltz AI, the modules feed the system. But the system is the star.`,
              `If you're ready to stop guessing and start winning — welcome to Waltz AI. The ecosystem that grows your brand. The intelligence that drives your future.`,
            ].map((text, idx) => (
              <p
                key={idx}
                className="text-sm md:text-base lg:text-[20px] lg:leading-[28px] leading-relaxed"
              >
                {text}
              </p>
            ))}

            {/* Name and signature block */}
            <div className="pt-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
              <div className="flex items-center gap-4">
                {/* CEO Image (Mobile/Tablet only) */}
                <div className="md:hidden relative w-[80px] h-[120px] rounded overflow-hidden flex-shrink-0">
                  <Image
                    src="/images/ceo.jpg"
                    alt="Eric Schouten"
                    fill
                    className="object-cover rounded-md"
                  />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold">Eric Schouten</h3>
                  <p className="text-sm md:text-base lg:text-lg text-gray-400">CEO at WaltzAI</p>
                </div>
              </div>

              {/* Signature image (desktop only) */}
              <div className="hidden md:block">
                <Image
                  src="/images/sign.svg"
                  alt="Eric Schouten signature"
                  width={200}
                  height={80}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
  
     
    </section>
  )
}