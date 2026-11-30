import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function SiteHeader() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      {/* Added mx-auto to center the container */}
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          {/* Changed "TandaTech" to "Tanda Tech" */}
          <div className="flex h-10 w-10 items-center justify-center">
            <Image 
              src="/tanda-tech-logo.png" 
              alt="Tanda Tech Solutions Logo" 
              width={40} 
              height={40}
              className="object-contain"
            />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">Tanda Tech</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#services" className="transition-colors hover:text-white">
            Services
          </Link>
          <Link href="#about" className="transition-colors hover:text-white">
            About
          </Link>
          <Link href="#why-us" className="transition-colors hover:text-white">
            Why Us
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild className="bg-white text-black hover:bg-white/90">
            <Link href="#contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
