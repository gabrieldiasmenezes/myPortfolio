import Shell from "@/components/Shell"
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Projects from "@/components/Projects"
import { About, Experience, Education } from "@/components/Journey"
import Stack from "@/components/Stack"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Page() {
  return (
    <Shell>
      <Header />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Education />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </Shell>
  )
}
