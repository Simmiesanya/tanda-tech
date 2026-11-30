import Link from "next/link"
import { Github, Twitter, Linkedin } from 'lucide-react'
import Image from "next/image"

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black py-12">
      <div className="container mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-4 px-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center">
              <Image 
                src="/tanda-tech-logo.png" 
                alt="Tanda Tech Solutions Logo" 
                width={40} 
                height={40}
                className="object-contain"
              />
            </div>
            <span className="text-lg font-bold text-white">Tanda Tech</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Empowering businesses with secure, scalable, and innovative IT solutions.
          </p>
        </div>
        
        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">Services</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-white">Data Engineering</Link></li>
            <li><Link href="#" className="hover:text-white">Cybersecurity</Link></li>
            <li><Link href="#" className="hover:text-white">Cloud Architecture</Link></li>
            <li><Link href="#" className="hover:text-white">Systems Integration</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">Company</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-white">About Us</Link></li>
            <li><Link href="#" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-12 border-t border-white/10 pt-8 text-center text-sm text-muted-foreground px-4">
        © 2025 Tanda Tech Solutions. All rights reserved.
      </div>
    </footer>
  )
}
