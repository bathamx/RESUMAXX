import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../common/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08090b] px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2">
        <div>
          <Logo />

          <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-400">
            Intelligent resume analysis to help you build stronger
            applications and move forward in your career.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <h3 className="text-sm font-semibold text-white">Explore</h3>

          <Link to="/" className="text-sm text-zinc-400 hover:text-white">
            Home
          </Link>

          <a href="#features" className="text-sm text-zinc-400 hover:text-white">
            Features
          </a>

          <Link to="/analyze" className="text-sm text-zinc-400 hover:text-white">
            Analyze Resume
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} RESUMAX. All rights reserved.</p>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 hover:text-white"
        >
          GitHub <ArrowUpRight size={13} />
        </a>
      </div>
    </footer>
  );
}