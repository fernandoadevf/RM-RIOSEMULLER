import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Feedbacks } from '@/components/sections/feedbacks'
import { FeaturedCarousel } from '@/components/sections/featured-carousel'
import { WhyInvest } from '@/components/sections/why-invest'
import { Contact } from '@/components/sections/contact'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Feedbacks />
        <FeaturedCarousel />
        <WhyInvest />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
