import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import { Format, Calendar, Divisions, Clubs, Rules, Partners, Contact, Footer } from '@/components/Sections'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Format />
        <Calendar />
        <Divisions />
        <Clubs />
        <Rules />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
