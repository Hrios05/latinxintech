import mascot from '../assets/Pixel Axolotl Mascot.png'
import { navLinks } from '../content/navContent'

function Navbar() {
  return (
    <header className="relative z-20 w-full border-b border-[#2A2A2A]" style={{ background: 'rgba(13, 10, 20, 0.70)' }}>
      <div className="mx-auto flex h-[70px] w-full items-center justify-between px-6 md:px-16">
        <a href="#home" className="inline-flex items-center gap-1.5">
          <img src={mascot} alt="LatinxInTech mascot" className="h-12 w-12" />
          <span className="font-grotesk whitespace-nowrap text-[18px] font-medium leading-[1] tracking-[-0.01em] align-middle text-brand-text">
            Latinx<span className="text-[#FF9A00]">In</span>Tech
          </span>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-dm text-[13px] text-brand-text/70 transition-colors hover:text-brand-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#join" className="brand-button-primary px-5 py-2 text-[14px] leading-none">
          Join Us
        </a>
      </div>
    </header>
  )
}

export default Navbar
