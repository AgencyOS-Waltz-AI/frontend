import Image from "next/image"

interface Testimonial {
  id: string
  name: string
  title: string
  company: string
  quote: string
  image: string
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Frans Boven",
    title: "CEO",
    company: "Ollielella",
    quote:
      "\"The best tool in the market #1. This tool is amazing it really works so good and i have been searching for this many years. This will elevate my business to the next level and make money\"",
    image: "/images/client01.png",
  },
  {
    id: "2",
    name: "Jim Adams",
    title: "COO",
    company: "Suntek",
    quote:
      "\"We used to spend hours pulling reports and trying to understand our numbers. WaltzAI changed that. It gives us clear insights, right when we need them. I can't imagine going back to the old way.\"",
    image: "/images/client02.png",
  },
  {
    id: "3",
    name: "Templeton Peck",
    title: "Small Business Owner",
    company: "",
    quote:
      "\"I run a small shop, so I don't have a ton of time to figure out complicated tools. WaltzAI made it simple to understand my numbers and spot opportunities. It's helped me grow without the stress.\"",
    image: "/images/client03.png",
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16">
          Waltz AI: Trusted by marketers worldwide, celebrated for results.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#13152A] rounded-2xl p-6 md:p-8 flex flex-col h-full border border-[#272A41]"
            >
              <div className="flex items-center mb-6">
                <div className="relative w-16 h-16 mr-4 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-400">
                    {testimonial.title}
                    {testimonial.company && ` at ${testimonial.company}`}
                  </p>
                </div>
              </div>
              <p className="text-[15px] md:text-base text-gray-300 leading-relaxed flex-grow">
                {testimonial.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}