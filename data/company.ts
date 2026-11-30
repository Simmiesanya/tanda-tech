export const company = {
  name: 'Tanda Tech Solutions',
  tagline: 'Engineering technology. Empowering businesses.',
  description: 'Technology consulting, data engineering, cybersecurity, cloud architecture and systems integration in Lagos, Nigeria.',
  email: 'info@tandatechsol.com',
  sales: 'sales@tandatechsol.com',
  support: 'support@tandatechsol.com',
  phone: '+234 902 276 7507',
  phoneHref: 'tel:+2349022767507',
  whatsapp: 'https://wa.me/2349022767507',
  address: '4 Babatope Bejide Street, Lekki Phase 1, Lagos, Nigeria',
  directions: 'https://www.google.com/maps/search/?api=1&query=4%20Babatope%20Bejide%20Street%2C%20Lekki%20Phase%201%2C%20Lagos%2C%20Nigeria',
  linkedin: 'https://www.linkedin.com/search/results/companies/?keywords=Tanda%20Tech%20Solutions',
  hours: [['Monday – Friday', '9:00 AM – 5:00 PM'], ['Saturday', '9:00 AM – 3:00 PM'], ['Sunday & public holidays', 'Closed']],
} as const
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://tandatechsol.com').replace(/\/$/, '')
export const demoNotice = 'Academic demonstration: project histories, results and fictional collaborators are illustrative, not verified commercial engagements.'
