import Image from "next/image"

export default function RecognitionSection() {
  return (
    <section className="max-w-6xl mx-auto py-20 md:py-24">
      
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8">
          
          <div className="max-w-2xl text-center lg:text-left">
            <h2 className="
              font-bold text-white
              text-[24px] leading-[32px]
              md:text-[32px] md:leading-[40px]
              lg:text-[40px] lg:leading-[48px]
            ">
              A recognized leader
              <br />
              loved by customers
              <br />
              around the world
            </h2>
          </div>

          {/* Rating Box */}
          <div className="bg-[#0a0a1a] rounded-2xl border border-gray-800 px-6 py-4 flex items-center gap-4 mx-auto lg:mx-0">
            <div className="relative w-12 h-12">
              <Image
                src="/images/greenstar.png"
                alt="Green Star"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">4.9/5</p>
              <p className="text-xl text-white">40+ reviews</p>
            </div>
          </div>

        </div>
      
    </section>
  )
}