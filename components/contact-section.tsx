"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { submitContactForm } from "@/app/actions"

export function ContactSection() {
  const [isPending, startTransition] = useTransition()
  const { toast } = useToast()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    
    startTransition(async () => {
      const result = await submitContactForm(null, formData)

      if (result.success) {
        toast({
          title: "Success",
          description: result.message,
        })
        // Reset form
        ;(event.target as HTMLFormElement).reset()
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.message,
        })
      }
    })
  }

  return (
    <section id="contact" className="py-24 border-t border-white/10 bg-black">
      {/* Added mx-auto to center the container */}
      <div className="container mx-auto max-w-4xl text-center px-4">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
          Ready to modernize your IT?
        </h2>
        <p className="text-lg text-muted-foreground mb-12">
          Get in touch with our team to discuss your specific needs and how we can help you scale securely.
        </p>
        
        <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-left">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="first-name" className="text-sm font-medium text-white">First name</label>
                <Input 
                  id="first-name" 
                  name="firstName" 
                  placeholder="John" 
                  required
                  className="bg-black/50 border-white/10 text-white placeholder:text-muted-foreground" 
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="last-name" className="text-sm font-medium text-white">Last name</label>
                <Input 
                  id="last-name" 
                  name="lastName" 
                  placeholder="Doe" 
                  required
                  className="bg-black/50 border-white/10 text-white placeholder:text-muted-foreground" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-white">Email</label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="john@company.com" 
                required
                className="bg-black/50 border-white/10 text-white placeholder:text-muted-foreground" 
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-white">Message</label>
              <Textarea 
                id="message" 
                name="message" 
                placeholder="Tell us about your project..." 
                required
                className="min-h-[100px] bg-black/50 border-white/10 text-white placeholder:text-muted-foreground" 
              />
            </div>
            <Button 
              type="submit" 
              disabled={isPending}
              className="w-full bg-white text-black hover:bg-white/90"
            >
              {isPending ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
