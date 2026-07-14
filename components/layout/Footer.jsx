import React from 'react'
import Link from 'next/link'

const footerLinks = {
  shop: [
    { name: 'New Arrivals', href: '/new-arrivals' },
    { name: 'Men', href: '/men' },
    { name: 'Women', href: '/women' },
    { name: 'Collections', href: '/collections' },
    { name: 'Sale', href: '/sale' },
  ],
  help: [
    { name: 'Contact Us', href: '/contact' },
    { name: 'Shipping & Returns', href: '/shipping' },
    { name: 'Size Guide', href: '/size-guide' },
    { name: 'FAQ', href: '/faq' },
  ],
  company: [
    { name: 'Our Story', href: '/story' },
    { name: 'Journal', href: '/journal' },
    { name: 'Careers', href: '/careers' },
    { name: 'Sustainability', href: '/sustainability' },
  ],
}

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#0a0a0a] px-6 pt-20 pb-10 lg:px-16 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="block text-sm tracking-[0.25em] text-[#f3f0ea]">
              MAISON.NOIR
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/40">
              Timeless elegance crafted for those who appreciate refined tailoring and premium fabrics.
            </p>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30">
              Shop
            </span>
            <ul className="mt-4 space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs tracking-[0.1em] text-white/50 transition-opacity duration-300 hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30">
              Help
            </span>
            <ul className="mt-4 space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs tracking-[0.1em] text-white/50 transition-opacity duration-300 hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30">
              Company
            </span>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs tracking-[0.1em] text-white/50 transition-opacity duration-300 hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
              &copy; 2026 MAISON.NOIR. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-[10px] uppercase tracking-[0.15em] text-white/30 transition-opacity duration-300 hover:text-white/60">
                Privacy
              </Link>
              <Link href="/terms" className="text-[10px] uppercase tracking-[0.15em] text-white/30 transition-opacity duration-300 hover:text-white/60">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
