import React from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, Instagram, Facebook, CheckCircle2, BadgeCheck, Globe } from 'lucide-react'

// ==== UI PRIMITIVES (Tailwind) ====
export const Button = ({ as: Tag = 'button', className = '', children, ...props }) => (
  <Tag className={`inline-flex items-center justify-center px-4 py-2 rounded-xl border border-transparent shadow-sm text-sm font-medium bg-black text-white hover:opacity-90 transition ${className}`} {...props}>
    {children}
  </Tag>
)

export const Card = ({ className = '', children }) => (
  <div className={`bg-white border rounded-3xl shadow-sm ${className}`}>{children}</div>
)
export const CardHeader = ({ className = '', children }) => (
  <div className={`p-5 ${className}`}>{children}</div>
)
export const CardTitle = ({ className = '', children }) => (
  <h3 className={`text-lg font-semibold ${className}`}>{children}</h3>
)
export const CardContent = ({ className = '', children }) => (
  <div className={`px-5 pb-5 ${className}`}>{children}</div>
)
export const Input = (props) => (
  <input {...props} className={`w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/20 ${props.className || ''}`} />
)
export const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs">{children}</span>
)

// ==== COMPANY DATA ====
const company = {
  name: 'GS Customizers',
  city: 'Everett, MA',
  blurb: 'Premium DTF printing and product personalization for brands, stores and businesses.',
  phone: '+1 (857) 302-8814',
  whatsapp: 'https://wa.me/18573028814?text=Hello%20GS%20Customizers,%20I%20would%20like%20to%20place%20an%20order',
  email: 'contact@gscustomizers.com',
  instagram: 'https://instagram.com/',
  facebook: 'https://facebook.com/',
  website: 'https://gscustomizers.com',
  shipping: 'We ship all over the United States',
}

const products = [
  { id: 'mug', title: 'Custom Mugs', priceFrom: 12.9, image: 'https://images.unsplash.com/photo-1587583770061-50a6c6b2d7a2?q=80&w=1200&auto=format&fit=crop', bullets: ['High quality ceramic', 'Durable print', 'Multiple colors'] },
  { id: 'cup', title: 'Custom Cups', priceFrom: 10.9, image: 'https://images.unsplash.com/photo-1601042910464-36f43e60ec84?q=80&w=1200&auto=format&fit=crop', bullets: ['Sturdy cups', 'Vibrant artwork', 'Perfect for gifts'] },
  { id: 'keytag', title: 'Key Tags', priceFrom: 4.9, image: 'https://images.unsplash.com/photo-1511389026070-a14ae610a1be?q=80&w=1200&auto=format&fit=crop', bullets: ['Lightweight', 'Double sided print', 'Ideal for promotions'] },
  { id: 'cap', title: 'Caps & Hats', priceFrom: 14.9, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop', bullets: ['Comfortable', 'Urban style', 'Premium DTF print'] },
  { id: 'puzzle', title: 'Custom Puzzles', priceFrom: 19.9, image: 'https://images.unsplash.com/photo-1610701592706-7d4a1cb43f8a?q=80&w=1200&auto=format&fit=crop', bullets: ['Durable pieces', 'Detailed printing', 'Various sizes'] },
  { id: 'bag', title: 'Custom Bags', priceFrom: 15.9, image: 'https://images.unsplash.com/photo-1590874103328-eac38a7331a2?q=80&w=1200&auto=format&fit=crop', bullets: ['Eco-friendly', 'Durable', 'Great for events'] },
  { id: 'pen', title: 'Custom Pens', priceFrom: 2.9, image: 'https://images.unsplash.com/photo-1522202757859-34fedd8751e8?q=80&w=1200&auto=format&fit=crop', bullets: ['Logo printing', 'Perfect giveaways', 'Smooth writing'] },
  { id: 'tshirt', title: 'T-Shirts', priceFrom: 19.9, image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop', bullets: ['Premium cotton', 'Multiple colors', 'Durable DTF print'] },
  { id: 'business-card', title: 'Business Cards', priceFrom: 29.9, image: 'https://images.unsplash.com/photo-1587574293340-81a2d33d73d8?q=80&w=1200&auto=format&fit=crop', bullets: ['Premium paper', 'Custom finishes', 'Vivid colors'] },
  { id: 'post-card', title: 'Post Cards', priceFrom: 25.9, image: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1200&auto=format&fit=crop', bullets: ['Promotions & invitations', 'Different formats', 'High quality print'] },
  { id: 'flyer', title: 'Flyers', priceFrom: 49.9, image: 'https://images.unsplash.com/photo-1523287562758-66c7fc58967d?q=80&w=1200&auto=format&fit=crop', bullets: ['Events & promotions', 'Quality paper', 'Eye-catching colors'] },
  { id: 'menu', title: 'Menus', priceFrom: 59.9, image: 'https://images.unsplash.com/photo-1525186402429-b4ff38bedec6?q=80&w=1200&auto=format&fit=crop', bullets: ['Perfect for restaurants', 'Custom finishes', 'Long lasting'] },
]

const FeatureChip = ({ children }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-sm shadow-md">
    <BadgeCheck className="h-4 w-4" /> {children}
  </span>
)

const SectionTitle = ({ overline, title, subtitle }) => (
  <div className="mb-10 text-center">
    <p className="uppercase tracking-widest text-xs text-gray-500">{overline}</p>
    <h2 className="mt-2 text-3xl md:text-4xl font-bold">{title}</h2>
    {subtitle && <p className="mt-3 text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
)

export default function GSWebsite() {
  return (
    <div className="min-h-screen">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href={company.website} className="font-semibold text-lg">{company.name}</a>
          </div>
          <div className="flex items-center gap-2">
            <Button as="a" href={company.whatsapp} target="_blank" rel="noreferrer" className="rounded-2xl">
              <Phone className="w-4 h-4 mr-2"/> {company.phone}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 text-center">
          <motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className="text-4xl md:text-5xl font-bold">
            DTF Printing & Personalized Products
          </motion.h1>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">{company.blurb}</p>
          <div className="mt-6 flex justify-center gap-3">
            <Button as="a" href="#products" className="rounded-2xl">Shop Now</Button>
            <Button as="a" href={company.website} className="rounded-2xl bg-white text-black border">Visit Website</Button>
          </div>
          <div className="mt-6 flex justify-center flex-wrap gap-3 opacity-95">
            <FeatureChip>Fast shipping</FeatureChip>
            <FeatureChip>Premium quality</FeatureChip>
            <FeatureChip>Friendly support</FeatureChip>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <SectionTitle overline="Products & Services" title="Personalized for Your Brand" subtitle="Choose from our customized items and DTF printed products." />
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p) => (
            <Card key={p.id} className="overflow-hidden">
              <img src={p.image} alt={p.title} className="w-full h-56 object-cover" />
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {p.title}
                  <Badge>from ${p.priceFrom.toFixed(2)}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-gray-600 space-y-1">
                  {p.bullets.map((b, i) => (
                    <li key={i} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/>{b}</li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-2">
                  <Button className="rounded-xl">Add to Order</Button>
                  <Button className="rounded-xl bg-white text-black border">Details</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-10 text-center text-sm text-gray-600">
          Visit us at: <a href={company.website} className="text-blue-600 hover:underline">{company.website}</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-semibold">{company.name}</span>
            </div>
            <p className="mt-3 text-sm text-gray-600">{company.blurb}</p>
            <p className="mt-2 text-sm text-gray-600">{company.city} • {company.shipping}</p>
          </div>
          <div>
            <h5 className="font-semibold mb-3">Links</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#products" className="hover:text-black">Products</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-3">Contact</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4"/><a href={company.whatsapp} target="_blank" rel="noreferrer">WhatsApp: {company.phone}</a></li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4"/><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li className="flex items-center gap-2"><Instagram className="w-4 h-4"/><a href={company.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
              <li className="flex items-center gap-2"><Facebook className="w-4 h-4"/><a href={company.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
              <li className="flex items-center gap-2"><Globe className="w-4 h-4"/><a href={company.website} target="_blank" rel="noreferrer">{company.website}</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-3">Newsletter</h5>
            <div className="flex gap-2">
              <Input placeholder="Your email" />
              <Button>Subscribe</Button>
            </div>
            <p className="mt-2 text-xs text-gray-500">Get offers and updates.</p>
          </div>
        </div>
        <div className="text-center text-xs text-gray-500 py-6 border-t">© {new Date().getFullYear()} {company.name}. All rights reserved.</div>
      </footer>
    </div>
  )
}