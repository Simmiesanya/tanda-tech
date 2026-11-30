import { Database, Shield, Cloud, Settings, ArrowUpRight } from 'lucide-react'
import Link from "next/link"

const services = [
  {
    title: "Data Engineering",
    description: "Build scalable data pipelines and manage your data infrastructure with precision and efficiency.",
    icon: Database,
  },
  {
    title: "Cybersecurity",
    description: "Protect your business assets with advanced risk mitigation strategies and security protocols.",
    icon: Shield,
  },
  {
    title: "Cloud Architecture",
    description: "Design and deploy robust cloud infrastructure tailored to your business needs and growth.",
    icon: Cloud,
  },
  {
    title: "Systems Integration",
    description: "Seamlessly connect your software and hardware systems for automated, efficient workflows.",
    icon: Settings,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 border-t border-white/10 bg-black">
      {/* Added mx-auto to center the container */}
      <div className="container mx-auto px-4">
        {/* Centered the section header */}
        <div className="mb-16 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
            Enterprise-grade solutions.
          </h2>
          <p className="text-lg text-muted-foreground">
            We provide the technical foundation your business needs to scale securely.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.title} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-white/20 transition-colors">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
                <service.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{service.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
              <div className="absolute bottom-6 right-6 opacity-0 transform translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <ArrowUpRight className="h-5 w-5 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
