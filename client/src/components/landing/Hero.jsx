
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="resumax-background relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32">

      {/* Ambient lighting */}
      <div className="pointer-events-none absolute left-1/2 top-[8%] h-[280px] w-[450px] -translate-x-1/2 rounded-full bg-white/[0.05] blur-[100px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[220px] w-[400px] -translate-x-1/2 rounded-full bg-white/[0.025] blur-[100px]" />

      {/* Diagonal light */}
      <div className="pointer-events-none absolute left-[-20%] top-[55%] h-px w-[140%] rotate-[-17deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">

        {/* Badge */}
        <div className="glass mb-7 inline-flex max-w-full items-center justify-center gap-2 rounded-full !px-4 !py-2 text-[9px] font-medium tracking-[1.2px] text-zinc-300 sm:text-xs sm:tracking-[1.4px]">
          <Sparkles size={14} className="shrink-0" />
          <span>AI-POWERED RESUME INTELLIGENCE</span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl leading-[1.05] font-bold tracking-[-2px] text-[#f5f5f7] sm:text-6xl sm:tracking-[-2.5px] md:text-7xl lg:text-[88px] lg:tracking-[-4px]">
          Your Resume.
          <br />
          Your Future.
          <br />
          <span className="bg-gradient-to-b from-white via-[#c4c4cc] to-[#73737e] bg-clip-text text-transparent">
            Maximized.
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl px-2 text-sm leading-7 text-zinc-400 sm:mt-7 sm:text-base sm:leading-8">
          Unlock your career potential with intelligent resume analysis.
          Get actionable insights, discover skill gaps, and optimize
          your resume for the role you truly want.
        </p>

        {/* Buttons */}
        <div className="!mt-3 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">

          <Link
            to="/analyze"
            className="group inline-flex h-10 items-center justify-center gap-3 rounded-full bg-white !px-8 text-sm font-semibold !text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-200 hover:shadow-[0_0_25px_rgba(255,255,255,0.12)]"
          >
            Analyze My Resume
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <a
            href="#features"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] !px-8 text-sm font-medium text-zinc-300 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
          >
            Explore Features
          </a>
        </div>

        {/* Trust text */}
        <div className="!mt-6 flex items-center justify-center gap-2 px-2 text-center text-[10px] text-zinc-500 sm:text-xs">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300 shadow-[0_0_10px_rgba(255,255,255,0.4)]" />
          Smart insights. Better applications. Stronger opportunities.
        </div>

      </div>
    </section>
  );
}
