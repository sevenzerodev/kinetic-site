import { z } from 'zod'

const projectSchema = z.object({
  name: z.string(),
  category: z.string(),
  description: z.string(),
  status: z.enum(['In development', 'Live', 'Coming soon']),
  href: z.string().url().or(z.literal('#')),
  featured: z.boolean(),
})

export const projects = [
  {
    name: 'Kinetic',
    category: 'Creative software',
    description: 'A powerful mobile video editor built for creators who want professional control without being tied to a desktop.',
    status: 'In development',
    href: '#',
    featured: true,
  },
] satisfies z.infer<typeof projectSchema>[]

export const socialLinks = [
  { label: 'Discord', short: 'D', href: 'https://discord.com/' },
  { label: 'Instagram', short: 'IG', href: 'https://instagram.com/' },
  { label: 'X', short: 'X', href: 'https://x.com/' },
]
