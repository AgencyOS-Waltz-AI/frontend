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
    name: "Blythe Lawson",
    title: "CEO",
    company: "WhoopGo",
    quote:
      '"The best tool in the market #1. This tool is amazing it really works so good and i have been searching for this many years. This will elevate my business to the next level and make money"',
    image: "/images/client01.png",
  },
  {
    id: "2",
    name: "Jim Adams",
    title: "COO",
    company: "Suntek",
    quote:
      '"We used to spend hours pulling reports and trying to understand our numbers. WaltzAI changed that. It gives us clear insights, right when we need them. I can\'t imagine going back to the old way."',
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

export default function TestimonialSection() {
  return (
    <section className="max-w-6xl mx-auto py-20 md:py-32">
      
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#0a0a1a] rounded-xl p-6 flex flex-col h-full border border-gray-800"
            >
              <div className="flex items-center mb-6">
                <div className="relative w-12 h-12 mr-4 overflow-hidden rounded-lg">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[20px] leading-[28px] font-semibold text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-[16px] leading-[24px] text-gray-400">
                    {testimonial.title}
                    {testimonial.company && ` at ${testimonial.company}`}
                  </p>
                </div>
              </div>
              <p className="text-[16px] leading-[24px] text-gray-300 flex-grow">
                {testimonial.quote}
              </p>
            </div>
          ))}
        </div>
      
    </section>
  )
}