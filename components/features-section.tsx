import { CheckCircle2 } from 'lucide-react'

export function FeaturesSection() {
  return (
    <section id="why-us" className="py-24 border-t border-white/10 bg-black relative overflow-hidden">
      <div className="absolute right-0 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-blue-900/20 blur-[120px]"></div>
      
      <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center px-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">
            Why leading companies trust Tanda Tech.
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            We don't just fix problems; we engineer solutions that drive business growth. Our team of experts brings enterprise-level capability to your organization.
          </p>
          
          <div className="space-y-4">
            {[
              "Reliable & Secure Infrastructure",
              "Innovative Technical Expertise",
              "Business-Focused Results",
              "24/7 Dedicated Support",
              "Scalable Cloud Solutions",
              "Compliance & Risk Management"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-blue-500" />
                <span className="text-white">{item}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative rounded-2xl border border-white/10 bg-white/5 p-8 lg:p-12">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-4xl font-bold text-white mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime Guarantee</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Monitoring</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Enterprise Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Secure Data</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
