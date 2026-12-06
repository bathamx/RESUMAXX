
import {
  ChartNoAxesCombined,
  ShieldCheck,
  Target,
  Brain,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: ChartNoAxesCombined,
    title: "AI Resume Scoring",
    description:
      "Get an intelligent evaluation of your resume with a score that highlights its strengths and areas that need improvement.",
    tag: "RESUME QUALITY",
  },
  {
    icon: ShieldCheck,
    title: "ATS Compatibility",
    description:
      "Optimize your resume structure, formatting, and keywords to improve its compatibility with Applicant Tracking Systems.",
    tag: "ATS OPTIMIZATION",
  },
  {
    icon: Target,
    title: "Job Match Analysis",
    description:
      "Compare your resume against your target role to understand how closely your experience aligns with job requirements.",
    tag: "ROLE MATCHING",
  },
  {
    icon: Brain,
    title: "Skill Gap Detection",
    description:
      "Discover missing skills, identify knowledge gaps, and understand what you need to strengthen for your desired career.",
    tag: "SKILL INTELLIGENCE",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative w-full scroll-mt-28 overflow-x-clip px-5 py-20 sm:px-8 sm:py-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-white/[0.025] blur-[120px]" />

      {/* Main container */}
      <div className="relative z-10 mx-auto w-full max-w-6xl">

        {/* Heading */}
        <div className="mx-auto mb-14 w-full max-w-3xl text-center sm:mb-16">
          <span className="mb-4 inline-block text-xs font-medium tracking-[3px] text-zinc-500">
            WHAT RESUMAX OFFERS
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Everything you need to
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              {" "}stand out.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            More than a resume checker. Your personal career intelligence
            tool to help you apply smarter and move forward with confidence.
          </p>
        </div>

        {/* Feature cards */}
        <div className="mx-auto grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative min-w-0 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18] hover:bg-white/[0.045] hover:shadow-[0_10px_40px_rgba(255,255,255,0.025)] sm:p-7"
              >
                {/* Card glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/[0.035] blur-[70px] transition-all duration-500 group-hover:bg-white/[0.07]" />

                {/* Icon and number */}
                <div className="relative flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.045] text-zinc-200 transition-all duration-300 group-hover:border-white/[0.18] group-hover:bg-white/[0.08]">
                    <Icon size={21} strokeWidth={1.6} />
                  </div>

                  <span className="text-xs text-zinc-600">
                    0{index + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="relative mt-8">
                  <span className="text-[9px] font-medium tracking-[1.8px] text-zinc-500">
                    {feature.tag}
                  </span>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-100">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-400">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="text-xs text-zinc-500 transition-colors group-hover:text-zinc-300">
                    Explore insight
                  </span>

                  <ArrowUpRight
                    size={16}
                    className="text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
