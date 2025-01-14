import {
  Card,
  CardContent,
  // CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { pricingCards } from '@/utils/constants'
import clsx from 'clsx'
import { Check } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  // const prices = await stripe.prices.list({
  //   product: process.env.NEXT_PLURA_PRODUCT_ID,
  //   active: true
  // })

  return (
    <>
      <section className='md:pt-44 relative mt-[-70px] flex h-full w-full flex-col items-center justify-center'>
        <p className='text-center'>
          Transform Your Marketing with AI-Driven Landing Pages & Insights
        </p>
        <h1 className='md:text-[300px] text-center text-9xl font-bold'>
          Waltz AI
        </h1>
      </section>
      <section className='md:!mt-20 mt-[-60px] flex flex-col items-center justify-center gap-4'>
        <h2 className='text-center text-4xl'>Choose Your Plan</h2>
        <p className='text-center text-muted-foreground'>
          Ready to create your AI landing page?
          <br />
          Sign up today and start your free trial!
        </p>
        <div className='mb-20 mt-6 flex flex-wrap justify-center gap-4'>
          {pricingCards.map((card, index) => (
            //WIP for the future: Wire up free product from stripe
            <Card
              key={card.title}
              className={clsx(
                'flex w-[300px] flex-col justify-between transition-all duration-300',
                {
                  'border-2 border-black bg-black text-white': index === 1, // Apply border to the second card (Business Plan)
                  'border-2 border-transparent': index !== 1 // No border for other cards
                }
              )}
            >
              <CardHeader>
                <CardTitle
                  className={clsx('text-center text-lg font-bold', {
                    'text-muted-foreground': index !== 1 // Dim text for non-highlighted cards
                  })}
                >
                  {card.title}
                </CardTitle>
              </CardHeader>

              <CardContent className='text-center'>
                <p>{card.priceStarts}</p>
                <p className='text-4xl font-bold'>{card.price}</p>
                <p>{card.duration}</p>
              </CardContent>

              <CardFooter className='flex flex-col items-start gap-4'>
                <div>
                  {card.features.map(feature => (
                    <div key={feature} className='flex gap-2'>
                      <Check />
                      <p>{feature}</p>
                    </div>
                  ))}
                </div>
                <Link
                  // href='/agency/signup'
                  href='/agency/signin'
                  className={clsx(
                    'w-full rounded-md bg-white p-2 text-center text-black',
                    {
                      '!bg-black text-white': index !== 1 // Dim button for non-highlighted cards
                    }
                  )}
                >
                  Start free trial
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}
