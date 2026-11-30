'use server'

import { z } from "zod"

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactFormSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    message: formData.get("message"),
  })

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please check your entries and try again.",
    }
  }

  // Simulate email sending delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Example with Resend:
  // await resend.emails.send({
  //   from: 'Contact Form <onboarding@resend.dev>',
  //   to: 'your-email@example.com',
  //   subject: `New message from ${validatedFields.data.firstName} ${validatedFields.data.lastName}`,
  //   text: validatedFields.data.message,
  // })
  
  console.log("[v0] Contact form submitted:", validatedFields.data)

  return {
    success: true,
    message: "Message sent successfully! We'll get back to you soon.",
  }
}
