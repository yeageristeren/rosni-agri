import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react'

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 3000)
  }

  const sitemap = [
    {
      title: 'Solutions',
      links: [
        { name: 'Farm Intelligence', path: '/solutions#farm-intelligence' },
        { name: 'Agri Marketplace', path: '/solutions#marketplace' },
        { name: 'Farmer Advisory', path: '/solutions#advisory' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', path: '/about' },
        { name: 'Impact & ESG', path: '/impact' },
        { name: 'Careers', path: '/careers' },
        { name: 'Newsroom', path: '/news' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Case Studies', path: '/#case-studies' },
        { name: 'Technology Stack', path: '/#technology' },
        { name: 'Help Center', path: '/contact' },
        { name: 'Contact Sales', path: '/contact' },
      ],
    },
  ]

  return (
    <footer className="bg-deep-forest-green text-pure-white pt-space-14 pb-space-8 select-none font-roboto">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-10 mb-space-12 border-b border-pure-white/10 pb-space-12">
        {/* Brand Info */}
        <div className="lg:col-span-2 space-y-space-6">
          <Link to="/" className="flex items-center gap-space-2 group w-fit">
            <div className="w-10 h-10 rounded-full bg-cyan-blue flex items-center justify-center text-pure-white font-black text-xl shadow-subtle group-hover:shadow-card-hover transition-all">
              R
            </div>
            <div>
              <span className="text-body-large font-bold tracking-tight text-pure-white group-hover:text-cyan-blue transition-colors">
                ROSNI
              </span>
              <span className="text-xs block leading-none font-medium text-leaf-green">AGRITECH</span>
            </div>
          </Link>
          <p className="text-body-small text-muted-gray leading-relaxed max-w-sm">
            Empowering the agricultural ecosystem through real-time farm intelligence, digital marketplace linkages, and scientific advisory.
          </p>
          <div className="flex gap-space-4">
            <a href="#" className="w-9 h-9 rounded-full bg-pure-white/5 flex items-center justify-center text-muted-gray hover:text-cyan-blue hover:bg-pure-white/10 transition-all" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-pure-white/5 flex items-center justify-center text-muted-gray hover:text-cyan-blue hover:bg-pure-white/10 transition-all" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-pure-white/5 flex items-center justify-center text-muted-gray hover:text-cyan-blue hover:bg-pure-white/10 transition-all" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-pure-white/5 flex items-center justify-center text-muted-gray hover:text-cyan-blue hover:bg-pure-white/10 transition-all" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Sitemap Columns */}
        {sitemap.map((col) => (
          <div key={col.title} className="space-y-space-4">
            <h4 className="text-body-small font-semibold tracking-wider text-pure-white uppercase">
              {col.title}
            </h4>
            <ul className="space-y-space-3">
              {col.links.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-caption text-muted-gray hover:text-leaf-green transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-space-8">
        {/* Newsletter Form */}
        <div className="w-full lg:w-auto space-y-space-3">
          <h4 className="text-body-small font-semibold text-pure-white">
            Subscribe to our News & Insights
          </h4>
          <form onSubmit={handleSubscribe} className="flex gap-space-2 max-w-md w-full">
            <Input
              type="email"
              placeholder="Enter your corporate email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-pure-white/5 border-pure-white/10 text-pure-white placeholder:text-muted-gray focus-visible:ring-leaf-green max-w-xs h-9 text-xs"
              required
            />
            <Button type="submit" variant="secondary" size="sm" className="h-9 font-semibold gap-1">
              {subscribed ? 'Subscribed!' : 'Subscribe'}
              {!subscribed && <ArrowRight className="w-3.5 h-3.5" />}
            </Button>
          </form>
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap gap-x-space-6 gap-y-space-2 text-caption text-muted-gray">
          <span>&copy; {new Date().getFullYear()} RAIPL. All rights reserved.</span>
          <a href="#" className="hover:text-pure-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-pure-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-pure-white transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  )
}
