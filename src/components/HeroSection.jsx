import mascot from '../assets/Pixel Axolotl Mascot.png'
import Navbar from './Navbar'
import { heroContent } from '../content/heroContent'

function HeroSection() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-brand-vulcan">
      <div className="hero-glow hero-glow-orange -right-24 -top-24 h-[420px] w-[420px] md:h-[600px] md:w-[600px]" />
      <div className="hero-glow hero-glow-purple -bottom-24 -left-20 h-[340px] w-[340px] md:h-[500px] md:w-[500px]" />

      <Navbar />

      <div className="page-shell relative z-10 flex min-h-[calc(100vh-70px)] flex-col py-8 md:py-10">

        <div className="grid flex-1 items-center gap-8 md:grid-cols-2 md:gap-4">
          <div className="max-w-xl md:pt-[55px]">
            <div className="font-dm inline-flex items-center rounded-full border border-[#5E3A00] bg-[#261700]/70 px-5 py-1.5 text-[14px] font-medium leading-none text-[#FF9A00]">
              <span className="mr-1.5">•</span>
              LatinxInTech Welcomes You!
            </div>

            <h1 className="font-syne mt-4 text-[56px] font-extrabold leading-[57px] tracking-[0] align-middle sm:text-[72px] sm:leading-[72px] md:h-[360px] md:w-[390px] md:text-[88px] md:leading-[89.76px]">
              {heroContent.titleLines.map((line) => (
                <span
                  key={line.text}
                  className={`block ${
                    line.tone === 'warm'
                      ? 'text-gradient-warm'
                      : 'text-brand-text'
                  }`}
                >
                  {line.text}
                </span>
              ))}
            </h1>

            <p className="font-dm mt-5 max-w-[520px] text-[18px] font-normal leading-[29.7px] tracking-[0] align-middle text-brand-text/90">
              {heroContent.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {heroContent.actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className={
                    action.variant === 'primary'
                      ? 'brand-button-primary'
                      : 'brand-button-secondary'
                  }
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>

          <div className="relative flex min-h-[320px] items-center justify-center md:min-h-0 md:justify-end">
            <img
              src={mascot}
              alt="Pixel axolotl mascot"
              className="animate-float relative z-10 h-auto w-[360px] drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)] md:w-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
