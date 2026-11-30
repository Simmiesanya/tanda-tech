import { Button } from "@/components/ui/button"
import { ArrowRight, ShieldCheck, Database, Cloud } from 'lucide-react'
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px]"></div>

      <div className="container mx-auto relative z-10 flex flex-col items-center text-center px-4">
        <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-white backdrop-blur-xl mb-8">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2"></span>
          Innovating IT Solutions for 2025
        </div>
        
        <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-white sm:text-7xl mb-6">
          The complete platform for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
            modern IT infrastructure.
          </span>
        </h1>
        
        <p className="max-w-2xl text-lg text-muted-foreground mb-10">
          Tanda Tech Solutions handles the complex IT needs of businesses, allowing you to operate securely and efficiently. From data engineering to cybersecurity.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button asChild size="lg" className="bg-white text-black hover:bg-white/90 h-12 px-8 text-base">
            <Link href="#contact">
              Start Building
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white h-12 px-8 text-base">
            <Link href="#services">Explore Services</Link>
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left w-full max-w-4xl border-t border-white/10 pt-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-white font-semibold">
              <Database className="h-5 w-5 text-blue-500" />
              <span>Data Engineering</span>
            </div>
            <p className="text-sm text-muted-foreground">Scalable data pipelines and management.</p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-white font-semibold">
              <ShieldCheck className="h-5 w-5 text-blue-500" />
              <span>Cybersecurity</span>
            </div>
            <p className="text-sm text-muted-foreground">Advanced risk mitigation and protection.</p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-white font-semibold">
              <Cloud className="h-5 w-5 text-blue-500" />
              <span>Cloud Architecture</span>
            </div>
            <p className="text-sm text-muted-foreground">Robust infrastructure for growth.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
