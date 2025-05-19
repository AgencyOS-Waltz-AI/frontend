"use client"

import { ArrowRight } from "lucide-react"
import AnimatedTextLine from "./AnimatedTextLine"
import Button from "@/components/ui/Button"

export default function CTASection() {
  return (
    <section className="max-w-6xl mx-auto py-8 md:py-24">
      
        <div className="text-center space-y-4 mb-12">
          <AnimatedTextLine initiallyVisible={false} className="text-center">
            Imagine an AI that not only understands your audience... but adapts to them. Waltz AI
          </AnimatedTextLine>
          <AnimatedTextLine className="text-center">
            integrates with landing pages, websites, email campaigns, and social media, executing optimizations before
            you even realize they&apos;re needed.
          </AnimatedTextLine>
        </div>

        <div className="flex justify-center mt-16">
          <Button
            variant="plainBlue"
            size="plain"
            className="bg-[#f26241] hover:bg-[#e05535] border-[#f26241] hover:border-[#e05535] text-white hover:text-white text-lg flex items-center"
          >
            Try it for free <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      
    </section>
  )
}