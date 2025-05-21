import Image from "next/image"

export default function Testimonial() {
  return (
    <section className="w-full bg-[#0d0e17] py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col h-[470px] pb-8 md:flex-row items-start gap-8 md:gap-12 lg:gap-16">
          <div className="flex h-full flex-col space-y-6 md:w-1/3 justify-between">
            <div className="relative h-12 w-48">
              <Image
                src="/images/whoopgo.png"
                alt="WhoopGo! Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-white/10">
                <Image src="/images/ceo-whoopgo.png" alt="Profile picture" fill className="object-cover" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-xl font-bold text-white">Dave Kortekass</h3>
                <p className="text-sm text-gray-400">CEO at WhoopGo!</p>
              </div>
            </div>
          </div>

          <div className="md:w-2/3">
            <blockquote className="text-white">
              <p className="text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed md:leading-relaxed lg:leading-relaxed">
                Waltz AI gives us speed, control, and clarity, exactly what we needed. At WhoopGo!, we use Waltz AI for
                our entire website, landing pages, CRM, and onboarding. What used to take weeks now takes days with
                better results. We launched in just a few days without developers. Describe what you need, and Waltz AI
                builds it simple and efficient. It learns from user behavior and provides clear, actionable insights.
                We&apos;ve already seen higher activation and conversion rates.
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
