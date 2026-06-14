export default function Footer() {
  return (
    <footer className="bg-black/40 border-t border-white/5 mt-16 sm:mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

        {/* ─── Top Row: Link Columns ─── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 sm:gap-10 mb-10">

          {/* Column 1 — Products */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40 mb-4">
              Products
            </h4>
            <ul className="space-y-2.5">
              {['Men', 'Women', 'Kids', 'Accessories', 'Sale'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 — Support */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40 mb-4">
              Support
            </h4>
            <ul className="space-y-2.5">
              {['Order Status', 'Shipping & Delivery', 'Returns', 'Payment Options', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {['About Us', 'Careers', 'News', 'Sustainability', 'Investors'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Promo / Newsletter */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40 mb-4">
              Stay Connected
            </h4>
            <p className="text-sm text-white/50 mb-4 leading-relaxed">
              Get early access to new products and exclusive offers.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 bg-white/5 border border-white/10 rounded-l-full px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-blue-500/50 transition-colors"
              />
              <button className="bg-white text-black text-sm font-medium px-5 rounded-r-full hover:bg-white/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* ─── Social + Legal ─── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-white/5">
          {/* Social icons */}
          <div className="flex items-center gap-4">
            {[
              { label: 'Twitter', path: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z' },
              { label: 'Facebook', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
              { label: 'YouTube', path: 'M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z M9.75 15.02V8.98l5.5 3.02-5.5 3.02z' },
              { label: 'Instagram', path: 'M17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5zm0 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10zm-5 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm5-3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z' },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                className="text-white/40 hover:text-white transition-colors"
                aria-label={social.label}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>

          {/* Legal links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {['Guides', 'Terms of Sale', 'Terms of Use', 'Privacy Policy'].map((item) => (
              <a key={item} href="#" className="text-[12px] text-white/40 hover:text-white/70 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* ─── Bottom bar ─── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mt-6 pt-4 border-t border-white/[3%]">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-white/30">🌐</span>
            <span className="text-[11px] text-white/30">United States</span>
          </div>
          <p className="text-[11px] text-white/25">
            © 2026 Store, Inc. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
